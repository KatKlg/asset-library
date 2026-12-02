//
//  DetailView.swift
//  Asset Library
//

import SwiftUI
import AppKit

struct DetailView: View {
    let asset: Asset
    var isFavorite = false
    var isArchived = false
    var onToggleFavorite: () -> Void = {}
    var onToggleArchive: () -> Void = {}

    private var metaFields: [(String, String)] {
        ["Type", "Status", "Package", "Import", "Source", "Used in", "Dependencies",
         "Last updated", "Parameters", "Improvement ideas"]
            .compactMap { key in
                guard let v = asset.metaValue(key), !v.isEmpty else { return nil }
                return (key, v)
            }
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                // Header
                HStack(spacing: 10) {
                    Text(asset.name).font(.title.bold())
                    Badge(text: asset.category, tint: .purple)
                    if asset.featured { Badge(text: "Featured", tint: .yellow) }
                    if !asset.status.isEmpty { Badge(text: asset.status, tint: .teal) }
                    Spacer()
                    Button(action: onToggleFavorite) {
                        Image(systemName: isFavorite ? "star.fill" : "star")
                            .font(.title3)
                            .foregroundStyle(isFavorite ? .yellow : .secondary)
                    }
                    .buttonStyle(.borderless)
                    .help(isFavorite ? "Remove from Favorites" : "Add to Favorites")
                    Button(isArchived ? "Unarchive" : "Archive", action: onToggleArchive)
                        .controlSize(.small)
                        .help(isArchived ? "Bring this asset back into the lists" : "Hide this asset from the lists")
                }
                Text(asset.location.group + (asset.location.subgroup.isEmpty ? "" : " › " + asset.location.subgroup))
                    .font(.callout).foregroundStyle(.secondary)

                if !asset.description.isEmpty {
                    Text(asset.description).fixedSize(horizontal: false, vertical: true)
                }

                if !asset.tags.isEmpty {
                    HStack { ForEach(asset.tags, id: \.self) { Tag($0) } }
                }

                // Live / real preview
                LivePreview(name: asset.name)

                // Metadata
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())],
                          alignment: .leading, spacing: 12) {
                    ForEach(metaFields, id: \.0) { key, value in
                        VStack(alignment: .leading, spacing: 2) {
                            Text(key.uppercased()).font(.caption2).foregroundStyle(.secondary)
                            Text(value).font(.callout).textSelection(.enabled)
                        }
                    }
                }

                // Source
                Text("SOURCE").font(.caption).foregroundStyle(.secondary)
                ForEach(asset.files) { FileCodeView(file: $0) }
            }
            .padding(24)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}

struct Badge: View {
    let text: String
    let tint: Color
    var body: some View {
        Text(text)
            .font(.caption2.weight(.semibold))
            .textCase(.uppercase)
            .padding(.horizontal, 8).padding(.vertical, 3)
            .background(tint.opacity(0.15), in: Capsule())
            .overlay(Capsule().stroke(tint.opacity(0.4), lineWidth: 1))
            .foregroundStyle(tint)
    }
}

struct Tag: View {
    let text: String
    init(_ text: String) { self.text = text }
    var body: some View {
        Text(text)
            .font(.caption2)
            .padding(.horizontal, 8).padding(.vertical, 2)
            .background(.white.opacity(0.06), in: Capsule())
            .foregroundStyle(.secondary)
    }
}

struct FileCodeView: View {
    let file: AssetFile

    var body: some View {
        DisclosureGroup {
            ScrollView([.horizontal, .vertical]) {
                Text(file.code)
                    .font(.system(.body, design: .monospaced))
                    .textSelection(.enabled)
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
            .frame(maxHeight: 420)
            .background(Color.black.opacity(0.45))
        } label: {
            HStack {
                Text(file.name).font(.system(.body, design: .monospaced))
                Text("\(file.lines) lines").font(.caption).foregroundStyle(.secondary)
                Spacer()
                Text(file.path).font(.caption).foregroundStyle(.tertiary)
                    .lineLimit(1).truncationMode(.middle)
                Button("Copy") { copy() }.buttonStyle(.borderedProminent).controlSize(.small)
            }
        }
        .padding(10)
        .background(.white.opacity(0.04), in: RoundedRectangle(cornerRadius: 10))
    }

    private func copy() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(file.code, forType: .string)
    }
}
