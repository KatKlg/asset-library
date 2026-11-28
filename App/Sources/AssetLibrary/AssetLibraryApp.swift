//
//  AssetLibraryApp.swift
//  Asset Library
//

import SwiftUI
import AppKit
import CatooUI

final class AppDelegate: NSObject, NSApplicationDelegate {
    func applicationDidFinishLaunching(_ notification: Notification) {
        // A bare SwiftPM executable defaults to a background activation policy,
        // which is why the window couldn't take keyboard focus (typing went to
        // Xcode). Regular policy + activate makes it a proper foreground app.
        NSApp.setActivationPolicy(.regular)
        NSApp.activate(ignoringOtherApps: true)
    }
}

@main
struct AssetLibraryApp: App {
    @NSApplicationDelegateAdaptor(AppDelegate.self) private var appDelegate

    var body: some Scene {
        WindowGroup("Asset Library") {
            // The app is its own demo: real WindowServer backdrop blur +
            // glass background, straight from the CatooUI package.
            ContentView()
                .mainWindowGlassBackground()
                .background(GlassWindowConfigurator())
        }
        .defaultSize(width: 1150, height: 780)
    }
}
