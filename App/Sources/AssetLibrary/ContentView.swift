//
//  ContentView.swift
//  Asset Library
//

import SwiftUI

struct ContentView: View {
    @State private var assets: [Asset] = []
    @State private var search = ""
    @State private var selection: Asset.ID?
    @AppStorage("selectedDomain") private var selectedDomain = ""
    @State private var collapsedKinds: Set<String> =
        Set(UserDefaults.standard.stringArray(forKey: "collapsedKinds") ?? [])
    @State private var hoveredKind: String?

    private var filtered: [Asset] {
        let q = search.trimmingCharacters(in: .whitespaces).lowercased()
        guard !q.isEmpty else { return assets }
        return assets.filter {
            $0.name.lowercased().contains(q)
            || $0.description.lowercased().contains(q)
            || $0.tags.contains { $0.lowercased().contains(q) }
            || ($0.metaValue("Type") ?? "").lowercased().contains(q)
            || $0.domain.lowercased().contains(q)
            || $0.kind.lowercased().contains(q)
        }
    }

    /// All domains present in the library, first-seen order.
    private var domains: [String] {
        var seen: [String] = []
        for a in assets where !seen.contains(a.domain) { seen.append(a.domain) }
        return seen
    }

    /// Kinds within the selected domain, each with its assets.
    private var kindGroups: [(kind: String, items: [Asset])] {
        var order: [String] = []
        var map: [String: [Asset]] = [:]
        for a in filtered where a.domain == selectedDomain {
            if map[a.kind] == nil { order.append(a.kind) }
            map[a.kind, default: []].append(a)
        }
        return order.map { ($0, map[$0]!) }
    }

    var body: some View {
        NavigationSplitView {
            VStack(spacing: 0) {
                Picker("Domain", selection: $selectedDomain) {
                    ForEach(domains, id: \.self) { Text($0).tag($0) }
                }
                .pickerStyle(.segmented)
                .labelsHidden()
                .padding(.horizontal, 10)
                .padding(.vertical, 8)

                List(selection: $selection) {
                    if search.trimmingCharacters(in: .whitespaces).isEmpty {
                        // Domain tab: kinds as collapsible sections; the whole
                        // header row toggles (chevron included).
                        ForEach(kindGroups, id: \.kind) { group in
                            let key = "\(selectedDomain)/\(group.kind)"
                            let expanded = !collapsedKinds.contains(key)
                            Section {
                                if expanded {
                                    ForEach(group.items) { asset in row(for: asset) }
                                }
                            } header: {
                                HStack {
                                    Text(group.kind)
                                    Spacer()
                                    Image(systemName: "chevron.right")
                                        .font(.caption.weight(.semibold))
                                        .foregroundStyle(.tertiary)
                                        .rotationEffect(.degrees(expanded ? 90 : 0))
                                        .opacity(hoveredKind == key ? 1 : 0)
                                }
                                .contentShape(Rectangle())
                                .onHover { hoveredKind = $0 ? key : nil }
                                .onTapGesture { toggle(key) }
                            }
                        }
                    } else {
                        // Searching: flat results across all domains
                        ForEach(filtered) { asset in row(for: asset) }
                    }
                }
                .listStyle(.sidebar)
            }
            .searchable(text: $search, prompt: "Search name, tag, description…")
            .navigationTitle("Asset Library")
            .navigationSplitViewColumnWidth(min: 210, ideal: 260, max: 420)
        } detail: {
            if let id = selection, let asset = assets.first(where: { $0.id == id }) {
                DetailView(asset: asset)
            } else {
                ContentUnavailableView("Select an asset",
                                       systemImage: "shippingbox",
                                       description: Text("Pick something from the library"))
            }
        }
        .onAppear {
            assets = RegistryParser.load()
            if selectedDomain.isEmpty { selectedDomain = domains.first ?? "" }
        }
        .onChange(of: domains) { _, new in
            if !new.contains(selectedDomain) { selectedDomain = new.first ?? "" }
        }
    }

    private func toggle(_ key: String) {
        if collapsedKinds.contains(key) {
            collapsedKinds.remove(key)
        } else {
            collapsedKinds.insert(key)
        }
        UserDefaults.standard.set(Array(collapsedKinds), forKey: "collapsedKinds")
    }

    private func row(for asset: Asset) -> some View {
        HStack {
            Text(asset.name)
            Spacer()
            if !asset.package.isEmpty { badge(packageShort(asset.package)) }
        }
        .tag(asset.id)
        .contentShape(Rectangle())
    }

    private func badge(_ text: String) -> some View {
        Text(text)
            .font(.caption2)
            .padding(.horizontal, 6).padding(.vertical, 1)
            .background(.white.opacity(0.07), in: Capsule())
            .foregroundStyle(.secondary)
    }

    /// "CatooUI · SwiftUI" → "SwiftUI"
    private func packageShort(_ package: String) -> String {
        package.components(separatedBy: " · ").last ?? package
    }
}
