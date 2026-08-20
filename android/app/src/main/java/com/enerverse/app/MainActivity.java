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
