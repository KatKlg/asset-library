//
//  LivePreviews.swift
//  Asset Library
//
//  The whole point of the app: previews are the REAL components, embedded
//  and interactive. Drag the knob. Click the buttons.
//

import SwiftUI
import AppKit
import CatooUI

struct LivePreview: View {
    let name: String

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack {
                Text("PREVIEW").font(.caption2).foregroundStyle(.secondary)
                Spacer()
                Text(hasLive ? "● live — interactive" : "rendered from the real asset")
                    .font(.caption2)
                    .foregroundStyle(hasLive ? Color.teal : Color.secondary)
            }
            .padding(.horizontal, 12).padding(.vertical, 7)
            Divider().opacity(0.3)
            content
                .frame(maxWidth: .infinity, minHeight: 220)
                .background(Color(red: 0x0b / 255, green: 0x0b / 255, blue: 0x10 / 255))
        }
        .clipShape(RoundedRectangle(cornerRadius: 12))
        .overlay(RoundedRectangle(cornerRadius: 12).stroke(.white.opacity(0.1)))
    }

    private var hasLive: Bool {
        ["GlassPanel", "NeonMeter", "Knob", "GradientSlider", "NeonButtonStyles",
         "AccentToggleStyle", "BalanceSlider", "BalanceArcControl", "PresetArcControl",
         "PanelGlassSurface", "VisualEffectView", "GlassWindowConfigurator"].contains(name)
    }

    @ViewBuilder private var content: some View {
        switch name {
        case "GlassPanel": GlassPanelLive()
        case "NeonMeter": NeonMeterLive()
        case "Knob": KnobLive()
        case "GradientSlider": GradientSliderLive()
        case "NeonButtonStyles": ButtonsLive()
        case "AccentToggleStyle": ToggleLive()
        case "BalanceSlider": BalanceSliderLive()
        case "BalanceArcControl": BalanceArcLive()
        case "PresetArcControl": PresetsLive()
        case "PanelGlassSurface": PanelSurfaceLive()
        case "VisualEffectView": VisualEffectLive()
        case "GlassWindowConfigurator": GlassWindowLive()
        case "WindowGlassBackground": BackgroundLive()
        case "Biquad": BiquadPlotView()
        default: StaticPreview(name: name)
        }
    }
}

// MARK: - Live component previews

private struct GlassPanelLive: View {
    @State private var on = true
    @State private var level = 0.45
    var body: some View {
        GlassPanel("Limiter", icon: "waveform", isOn: $on) {
            VStack(spacing: 14) {
                NeonMeter(label: "Output Level", value: level * 60 - 60, range: -60...0)
                GradientSlider(value: $level, range: 0...1)
            }
            .padding(.top, 4)
        }
        .padding(28)
        .frame(maxWidth: 420)
    }
}

private struct NeonMeterLive: View {
    @State private var drive = 0.65
    var body: some View {
        VStack(spacing: 20) {
            NeonMeter(label: "Output Level", value: drive * 60 - 60, range: -60...0)
            GradientSlider(value: $drive, range: 0...1)
                .frame(maxWidth: 300)
        }
        .padding(28)
    }
}

private struct KnobLive: View {
    @State private var value = 0.62
    var body: some View {
        VStack(spacing: 10) {
            Knob(value: $value, range: 0...1)
                .frame(width: 130, height: 130)
            Text(value, format: .number.precision(.fractionLength(2)))
                .font(.system(.callout, design: .monospaced))
                .foregroundStyle(.secondary)
        }
    }
}

private struct GradientSliderLive: View {
    @State private var value = 0.45
    var body: some View {
        VStack(spacing: 10) {
            GradientSlider(value: $value, range: 0...1)
                .frame(maxWidth: 340)
            Text(value, format: .number.precision(.fractionLength(2)))
                .font(.system(.callout, design: .monospaced))
                .foregroundStyle(.secondary)
        }
        .padding(28)
    }
}

private struct ButtonsLive: View {
    @State private var on = false
    var body: some View {
        HStack(spacing: 26) {
            Button(on ? "Running" : "Start") { on.toggle() }
                .buttonStyle(NeonButtonStyle(on: on))
            Button { } label: { Image(systemName: "play.fill") }
                .buttonStyle(NeonIconButtonStyle(size: 42))
            Button { on.toggle() } label: { Image(systemName: "gearshape") }
                .buttonStyle(GlassIconButtonStyle(isOn: on))
        }
    }
}

private struct BackgroundLive: View {
    var body: some View {
        ZStack {
            WindowGlassBackground()
            Text("Your content sits on top")
                .font(.callout)
                .foregroundStyle(.secondary)
        }
    }
}

private struct ToggleLive: View {
    @State private var on = true
    var body: some View {
        VStack(spacing: 18) {
            Toggle("Adaptive processing", isOn: $on).toggleStyle(AccentToggleStyle())
            Toggle("Small track", isOn: $on)
                .toggleStyle(AccentToggleStyle(trackWidth: 32, trackHeight: 20))
        }
        .padding(28)
    }
}

private struct BalanceSliderLive: View {
    @State private var value = -0.4
    var body: some View {
        VStack(spacing: 12) {
            BalanceSlider(value: $value)
                .frame(maxWidth: 340)
            Text(value, format: .number.precision(.fractionLength(2)))
                .font(.system(.callout, design: .monospaced))
                .foregroundStyle(.secondary)
        }
        .padding(28)
    }
}

private struct BalanceArcLive: View {
    @State private var value = 0.35
    var body: some View {
        HStack(spacing: 30) {
            BalanceArcControl(value: $value)
            BalanceArcControl(value: $value, width: 110, height: 92, buttonSize: 24)
        }
        .padding(28)
    }
}

private struct PresetsLive: View {
    @State private var occupied: Set<Int> = [0, 2]
    @State private var selected: Int? = 0
    var body: some View {
        VStack(spacing: 16) {
            PresetArcControl(occupiedSlots: occupied, selectedSlot: selected,
                             onSelect: { selected = $0 },
                             onSave: { occupied.insert($0); selected = $0 },
                             width: 150, height: 82, dotSize: 14, saveButtonSize: 34)
            Text("Tap a dot to recall · drag the save icon onto a dot")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .padding(28)
    }
}

private struct PanelSurfaceLive: View {
    var body: some View {
        ZStack {
            PanelGlassSurface()
                .modifier(SoftPanelShadow())
            Text("Any custom panel can share this surface")
                .font(.callout)
                .foregroundStyle(.secondary)
        }
        .frame(width: 360, height: 150)
        .padding(28)
    }
}

private struct VisualEffectLive: View {
    var body: some View {
        ZStack {
            LinearGradient(colors: [.pink.opacity(0.4), .blue.opacity(0.4)],
                           startPoint: .topLeading, endPoint: .bottomTrailing)
            VStack {
                Text("NSVisualEffectView (.hudWindow)")
                    .font(.callout)
                    .padding(20)
                    .background(VisualEffectView(material: .hudWindow, cornerRadius: 14))
                Text("Real AppKit material, rounded")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .padding(.top, 14)
            }
        }
    }
}

private struct GlassWindowLive: View {
    var body: some View {
        VStack(spacing: 12) {
            Image(systemName: "macwindow")
                .font(.system(size: 40))
                .foregroundStyle(LinearGradient(colors: [.pink, .purple, .blue],
                                                startPoint: .leading, endPoint: .trailing))
            Text("You're looking at it.")
                .font(.headline)
            Text("This entire app window uses GlassWindowConfigurator +\nWindowGlassBackground. Move it over other windows —\nthey show through, blurred by the WindowServer.")
                .font(.callout)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
        }
        .padding(28)
    }
}

// MARK: - Biquad: plot of the measured response (previews/Biquad.json)

private struct BiquadPlotView: View {
    private let dataURL = URL(fileURLWithPath: RegistryParser.libraryRoot + "/previews/Biquad.json")

    var body: some View {
        if let data = try? Data(contentsOf: dataURL),
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let points = json["points"] as? [[Double]] {
            VStack(spacing: 6) {
                Canvas { ctx, size in
                    let fMin = 20.0, fMax = 20000.0, dbMax = 12.0, dbMin = -12.0
                    let pad = 34.0
                    func fx(_ f: Double) -> Double {
                        pad + (log10(f / fMin) / log10(fMax / fMin)) * (size.width - pad - 10)
                    }
                    func fy(_ db: Double) -> Double {
                        10 + (dbMax - db) / (dbMax - dbMin) * (size.height - 40)
                    }
                    // 0 dB line
                    var zero = Path()
                    zero.move(to: CGPoint(x: pad, y: fy(0)))
                    zero.addLine(to: CGPoint(x: size.width - 10, y: fy(0)))
                    ctx.stroke(zero, with: .color(.white.opacity(0.25)), lineWidth: 1)
                    // curve
                    var path = Path()
                    for (i, p) in points.enumerated() where p.count == 2 {
                        let pt = CGPoint(x: fx(p[0]), y: fy(min(dbMax, max(dbMin, p[1]))))
                        i == 0 ? path.move(to: pt) : path.addLine(to: pt)
                    }
                    let gradient = Gradient(colors: [.pink, .purple, .blue])
                    ctx.stroke(path, with: .linearGradient(
                        gradient, startPoint: CGPoint(x: pad, y: 0),
                        endPoint: CGPoint(x: size.width, y: 0)), lineWidth: 2.5)
                }
                .frame(height: 190)
                if let kind = json["kind"] as? String, let f0 = json["f0"] as? Double {
                    Text("\(kind) @ \(Int(f0)) Hz — measured from compiled Biquad")
                        .font(.caption).foregroundStyle(.secondary)
                }
            }
            .padding()
        } else {
            StaticPreview(name: "Biquad")
        }
    }
}

// MARK: - Fallback: PNG from previews/ rendered by the harness

private struct StaticPreview: View {
    let name: String

    var body: some View {
        let url = URL(fileURLWithPath: RegistryParser.libraryRoot + "/previews/\(name).png")
        if let img = NSImage(contentsOf: url) {
            Image(nsImage: img)
                .resizable().scaledToFit()
                .frame(maxHeight: 220)
        } else {
            Text("No preview available for this asset")
                .foregroundStyle(.secondary)
                .padding(40)
        }
    }
}
