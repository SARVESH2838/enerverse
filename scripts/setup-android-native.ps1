$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$androidRoot = Join-Path $root "android"

if (-not (Test-Path $androidRoot)) {
  throw "Android project not found. Run 'npx cap add android' first."
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$javaDir = Join-Path $androidRoot "app\src\main\java\com\enerverse\app"
New-Item -ItemType Directory -Force -Path $javaDir | Out-Null

$mainActivity = @'
package com.enerverse.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(GreenWalkNativePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
'@
[System.IO.File]::WriteAllText(
  (Join-Path $javaDir "MainActivity.java"),
  $mainActivity,
  $utf8NoBom
)

$plugin = @'
package com.enerverse.app;

import android.Manifest;
import android.content.Context;
import android.content.pm.PackageManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Looper;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "GreenWalkNative",
    permissions = {
        @Permission(
            alias = "activity",
            strings = { Manifest.permission.ACTIVITY_RECOGNITION }
        ),
        @Permission(
            alias = "location",
            strings = {
                Manifest.permission.ACCESS_COARSE_LOCATION,
                Manifest.permission.ACCESS_FINE_LOCATION
            }
        )
    }
)
public class GreenWalkNativePlugin extends Plugin implements SensorEventListener, LocationListener {
    private SensorManager sensorManager;
    private Sensor sensor;
    private String sensorMode = "none";
    private boolean active = false;
    private int sessionSteps = 0;
    private float counterBaseline = -1f;

    private LocationManager locationManager;
    private boolean parkActive = false;
    private boolean parkHasFix = false;
    private boolean insidePark = false;
    private double parkLatitude = 0.0;
    private double parkLongitude = 0.0;
    private double parkRadiusMeters = 0.0;
    private double maxAccuracyMeters = 35.0;
    private double lastDistanceMeters = -1.0;
    private double lastAccuracyMeters = -1.0;
    private String lastProvider = "";
    private long lastLocationEpochMs = 0L;

    @Override
    public void load() {
        sensorManager = (SensorManager) getContext().getSystemService(Context.SENSOR_SERVICE);
        locationManager = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);

        if (sensorManager != null) {
            sensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR);
            if (sensor != null) {
                sensorMode = "detector";
            } else {
                sensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
                if (sensor != null) {
                    sensorMode = "counter";
                }
            }
        }
    }

    @PluginMethod
    public void getStatus(PluginCall call) {
        JSObject result = new JSObject();
        result.put("available", sensor != null);
        result.put("sensorMode", sensorMode);
        call.resolve(result);
    }

    @PluginMethod
    public void startSession(PluginCall call) {
        if (sensor == null || sensorManager == null) {
            call.reject("This Android device does not expose a step detector or step counter sensor.");
            return;
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && getPermissionState("activity") != PermissionState.GRANTED) {
            requestPermissionForAlias("activity", call, "activityPermissionCallback");
            return;
        }

        beginSession(call);
    }

    @PermissionCallback
    private void activityPermissionCallback(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q || getPermissionState("activity") == PermissionState.GRANTED) {
            beginSession(call);
        } else {
            call.reject("Physical activity permission is required for Green Walk step tracking.");
        }
    }

    private void beginSession(PluginCall call) {
        if (active) {
            call.resolve(sessionResult());
            return;
        }

        sessionSteps = 0;
        counterBaseline = -1f;
        active = true;

        boolean registered = sensorManager.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL);
        if (!registered) {
            active = false;
            call.reject("Android could not register the step sensor listener.");
            return;
        }

        call.resolve(sessionResult());
    }

    @PluginMethod
    public void stopSession(PluginCall call) {
        if (sensorManager != null) {
            sensorManager.unregisterListener(this);
        }
        active = false;
        call.resolve(sessionResult());
    }

    @PluginMethod
    public void getSession(PluginCall call) {
        call.resolve(sessionResult());
    }

    private JSObject sessionResult() {
        JSObject result = new JSObject();
        result.put("active", active);
        result.put("sessionSteps", sessionSteps);
        result.put("sensorMode", sensorMode.equals("none") ? "counter" : sensorMode);
        return result;
    }

    @PluginMethod
    public void startParkVerification(PluginCall call) {
        if (locationManager == null) {
            call.reject("Android location services are unavailable on this device.");
            return;
        }

        Double latitude = call.getDouble("latitude");
        Double longitude = call.getDouble("longitude");
        Double radiusMeters = call.getDouble("radiusMeters");
        Double accuracyMeters = call.getDouble("maxAccuracyMeters");

        if (latitude == null || longitude == null || radiusMeters == null || accuracyMeters == null) {
            call.reject("Smart Park latitude, longitude, radius and accuracy threshold are required.");
            return;
        }

        if (latitude < -90.0 || latitude > 90.0 || longitude < -180.0 || longitude > 180.0) {
            call.reject("The configured Smart Park coordinates are invalid.");
            return;
        }

        parkLatitude = latitude;
        parkLongitude = longitude;
        parkRadiusMeters = Math.max(15.0, Math.min(500.0, radiusMeters));
        maxAccuracyMeters = Math.max(10.0, Math.min(100.0, accuracyMeters));

        if (!hasForegroundLocationPermission()) {
            requestPermissionForAlias("location", call, "locationPermissionCallback");
            return;
        }

        beginParkVerification(call);
    }

    @PermissionCallback
    private void locationPermissionCallback(PluginCall call) {
        if (hasForegroundLocationPermission()) {
            beginParkVerification(call);
        } else {
            call.reject("Foreground location permission is required to verify the EnerVerse Smart Park zone.");
        }
    }

    private boolean hasForegroundLocationPermission() {
        return ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
            || ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void beginParkVerification(PluginCall call) {
        if (!hasForegroundLocationPermission()) {
            call.reject("Foreground location permission is not available.");
            return;
        }

        stopLocationUpdates();
        parkActive = true;
        parkHasFix = false;
        insidePark = false;
        lastDistanceMeters = -1.0;
        lastAccuracyMeters = -1.0;
        lastProvider = "";
        lastLocationEpochMs = 0L;

        try {
            boolean requested = false;

            if (locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                locationManager.requestLocationUpdates(
                    LocationManager.GPS_PROVIDER,
                    1500L,
                    1.0f,
                    this,
                    Looper.getMainLooper()
                );
                requested = true;
                Location cachedGps = locationManager.getLastKnownLocation(LocationManager.GPS_PROVIDER);
                if (cachedGps != null) updateParkLocation(cachedGps);
            }

            if (locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) {
                locationManager.requestLocationUpdates(
                    LocationManager.NETWORK_PROVIDER,
                    2000L,
                    2.0f,
                    this,
                    Looper.getMainLooper()
                );
                requested = true;
                Location cachedNetwork = locationManager.getLastKnownLocation(LocationManager.NETWORK_PROVIDER);
                if (cachedNetwork != null && !parkHasFix) updateParkLocation(cachedNetwork);
            }

            if (!requested) {
                parkActive = false;
                call.reject("Location is turned off. Enable device location and retry Smart Park verification.");
                return;
            }

            call.resolve(parkResult());
        } catch (SecurityException error) {
            parkActive = false;
            call.reject("Android denied location access for Smart Park verification.", error);
        } catch (IllegalArgumentException error) {
            parkActive = false;
            call.reject("Android could not start the configured location provider.", error);
        }
    }

    @PluginMethod
    public void stopParkVerification(PluginCall call) {
        stopLocationUpdates();
        parkActive = false;
        call.resolve(parkResult());
    }

    @PluginMethod
    public void getParkVerification(PluginCall call) {
        call.resolve(parkResult());
    }

    private void stopLocationUpdates() {
        if (locationManager == null || !hasForegroundLocationPermission()) return;
        try {
            locationManager.removeUpdates(this);
        } catch (SecurityException ignored) {
            // Permission may have been revoked while the session was active.
        }
    }

    private JSObject parkResult() {
        JSObject result = new JSObject();
        result.put("active", parkActive);
        result.put("hasFix", parkHasFix);
        result.put("insidePark", insidePark);
        result.put("radiusMeters", parkRadiusMeters);

        if (lastDistanceMeters >= 0.0) result.put("distanceMeters", lastDistanceMeters);
        if (lastAccuracyMeters >= 0.0) result.put("accuracyMeters", lastAccuracyMeters);
        if (!lastProvider.isEmpty()) result.put("provider", lastProvider);
        if (lastLocationEpochMs > 0L) result.put("updatedAtEpochMs", lastLocationEpochMs);

        return result;
    }

    private void updateParkLocation(Location location) {
        if (!parkActive || location == null) return;

        float[] distance = new float[1];
        Location.distanceBetween(
            location.getLatitude(),
            location.getLongitude(),
            parkLatitude,
            parkLongitude,
            distance
        );

        lastDistanceMeters = Math.max(0.0, distance[0]);
        lastAccuracyMeters = location.hasAccuracy() ? location.getAccuracy() : 9999.0;
        lastProvider = location.getProvider() == null ? "unknown" : location.getProvider();
        lastLocationEpochMs = location.getTime();

        long locationAgeMs = Math.abs(System.currentTimeMillis() - lastLocationEpochMs);
        boolean freshFix = locationAgeMs <= 30000L;
        boolean mockLocation = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ? location.isMock()
            : location.isFromMockProvider();

        parkHasFix = freshFix && !mockLocation && lastAccuracyMeters <= maxAccuracyMeters;
        insidePark = parkHasFix && lastDistanceMeters <= parkRadiusMeters;

        notifyListeners("parkStatus", parkResult());
    }

    @Override
    public void onLocationChanged(Location location) {
        updateParkLocation(location);
    }

    @Override
    public void onProviderEnabled(String provider) {
        // A later location callback will refresh the UI.
    }

    @Override
    public void onProviderDisabled(String provider) {
        if (parkActive) {
            parkHasFix = false;
            insidePark = false;
            notifyListeners("parkStatus", parkResult());
        }
    }

    @Override
    public void onStatusChanged(String provider, int status, Bundle extras) {
        // Kept for compatibility with older Android LocationListener contracts.
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (!active || event == null || event.sensor == null) {
            return;
        }

        if (event.sensor.getType() == Sensor.TYPE_STEP_DETECTOR) {
            sessionSteps += 1;
        } else if (event.sensor.getType() == Sensor.TYPE_STEP_COUNTER) {
            float current = event.values[0];
            if (counterBaseline < 0f) {
                counterBaseline = current;
            }
            sessionSteps = Math.max(0, Math.round(current - counterBaseline));
        }

        JSObject update = new JSObject();
        update.put("sessionSteps", sessionSteps);
        update.put("sensorMode", sensorMode);
        notifyListeners("stepUpdate", update);
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
        // No accuracy handling is required for the Android step sensors.
    }

    @Override
    protected void handleOnDestroy() {
        if (sensorManager != null) {
            sensorManager.unregisterListener(this);
        }
        stopLocationUpdates();
        active = false;
        parkActive = false;
        super.handleOnDestroy();
    }
}
'@
[System.IO.File]::WriteAllText(
  (Join-Path $javaDir "GreenWalkNativePlugin.java"),
  $plugin,
  $utf8NoBom
)

$manifestPath = Join-Path $androidRoot "app\src\main\AndroidManifest.xml"
$manifest = [System.IO.File]::ReadAllText($manifestPath)

if ($manifest -notmatch 'android.permission.ACTIVITY_RECOGNITION') {
  $permissionLine = '    <uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />'
  $manifest = $manifest.Replace('</manifest>', $permissionLine + "`r`n</manifest>")
}

if ($manifest -notmatch 'android.permission.ACCESS_COARSE_LOCATION') {
  $permissionLine = '    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />'
  $manifest = $manifest.Replace('</manifest>', $permissionLine + "`r`n</manifest>")
}

if ($manifest -notmatch 'android.permission.ACCESS_FINE_LOCATION') {
  $permissionLine = '    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />'
  $manifest = $manifest.Replace('</manifest>', $permissionLine + "`r`n</manifest>")
}

if ($manifest -notmatch 'android:scheme="com\.enerverse\.app"') {
  $deepLink = @'

            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="com.enerverse.app" android:host="auth" />
            </intent-filter>
'@

  $launcherClose = '</intent-filter>'
  $launcherIndex = $manifest.IndexOf($launcherClose)
  if ($launcherIndex -lt 0) {
    throw "Could not locate the launcher intent filter in AndroidManifest.xml."
  }
  $insertAt = $launcherIndex + $launcherClose.Length
  $manifest = $manifest.Insert($insertAt, $deepLink)
}

[System.IO.File]::WriteAllText($manifestPath, $manifest, $utf8NoBom)

Write-Host "EnerVerse Android native bridge installed successfully." -ForegroundColor Green
Write-Host "UTF-8 no-BOM encoding enforced for generated Android source files." -ForegroundColor Green
Write-Host "Next: npx cap sync android" -ForegroundColor Cyan
