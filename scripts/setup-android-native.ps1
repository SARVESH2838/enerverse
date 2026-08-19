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
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;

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
        )
    }
)
public class GreenWalkNativePlugin extends Plugin implements SensorEventListener {
    private SensorManager sensorManager;
    private Sensor sensor;
    private String sensorMode = "none";
    private boolean active = false;
    private int sessionSteps = 0;
    private float counterBaseline = -1f;

    @Override
    public void load() {
        sensorManager = (SensorManager) getContext().getSystemService(android.content.Context.SENSOR_SERVICE);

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
        active = false;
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
