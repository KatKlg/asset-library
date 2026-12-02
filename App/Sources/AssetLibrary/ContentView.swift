//
//  ContentView.swift
//  Asset Library
//
//  Sidebar: Featured / Favorites collections + Domain tabs (UI, Audio, Web).
//  Assets group by element type only — never by source app.
//  Triage: star favorites, archive assets you don't want; archived items
//  stay hidden until "Show archived" is enabled.
//

import SwiftUI

struct ContentView: View {
    @State private var assets: [Asset] = []
    @State private var search = ""
    @State private var selection: Asset.ID?
    @AppStorage("selectedDomain") private var selectedDomain = "Featured"
    @AppStorage("showArchived") private var showArchived = false
    @State private var collapsedKinds: Set<String> =
        Set(UserDefaults.standard.stringArray(forKey: "collapsedKinds") ?? [])
    @State private var favorites: Set<String> =
        Set(UserDefaults.standard.stringArray(forKey: "favorites") ?? [])
    @State private var archived: Set<String> =
        Set(UserDefaults.standard.stringArray(forKey: "archived") ?? [])
    @State private var hoveredKind: String?

    private static let featuredTab = "Featured"
    private static let favoritesTab = "Favorites"

    private var visible: [Asset] {
        showArchived ? assets : assets.filter { !archived.contains($0.name) }
    }

    private var filtered: [Asset] {
        let q = search.trimmingCharacters(in: .whitespaces).lowercased()
        guard !q.isEmpty else { return visible }
        return visible.filter {
            $0.name.lowercased().contains(q)
            || $0.description.lowercased().contains(q)
            || $0.tags.contains { $0.lowercased().contains(q) }
            || ($0.metaValue("Type") ?? "").lowercased().contains(q)
            || $0.domain.lowercased().contains(q)
            || $0.kind.lowercased().contains(q)
        }
    }

    /// Collections first, then real domains, first-seen order.
    private var domains: [String] {
        var seen: [String] = []
        for a in assets where !seen.contains(a.domain) { seen.append(a.domain) }
        return [Self.featuredTab, Self.favoritesTab] + seen
    }

    private func inSelectedTab(_ a: Asset) -> Bool {
        switch selectedDomain {
        case Self.featuredTab: return a.featured
        case Self.favoritesTab: return favorites.contains(a.name)
        default: return a.domain == selectedDomain
        }
    }

    /// Groups for the sidebar: element types within a domain tab,
    /// domains within the Featured/Favorites collections.
    private var displayGroups: [(title: String, items: [Asset])] {
        let isCollection = selectedDomain == Self.featuredTab || selectedDomain == Self.favoritesTab
        var order: [String] = []
        var map: [String: [Asset]] = [:]
        for a in filtered where inSelectedTab(a) {
            let key = isCollection ? a.domain : a.kind
            if map[key] == nil { order.append(key) }
            map[key, default: []].append(a)
        }
        return order.map { ($0, map[$0]!) }
    }

    var body: some View {
        NavigationSplitView {
            VStack(spacing: 0) {
                Picker("Domain", selection: $selectedDomain) {
                    ForEach(domains, id: \.self) { domain in
                        Text(domain == Self.featuredTab ? "★ Featured"
                             : domain == Self.favoritesTab ? "♥ Faves" : domain).tag(domain)
                    }
                }
                .pickerStyle(.segmented)
                .labelsHidden()
                .padding(.horizontal, 10)
                .padding(.vertical, 8)

                List(selection: $selection) {
                    if search.trimmingCharacters(in: .whitespaces).isEmpty {
                        ForEach(displayGroups, id: \.title) { group in
                            let key = "\(selectedDomain)/\(group.title)"
                            let expanded = !collapsedKinds.contains(key)
                            Section {
                                if expanded {
                                    ForEach(group.items) { asset in row(for: asset) }
                                }
                            } header: {
                                HStack {
                                    Text(group.title)
                                    Text("\(group.items.count)")
                                        .font(.caption2)
                                        .padding(.horizontal, 5).padding(.vertical, 1)
                                        .background(.white.opacity(0.07), in: Capsule())
                                        .foregroundStyle(.secondary)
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

                Toggle("Show archived", isOn: $showArchived)
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 8)
            }
            .searchable(text: $search, prompt: "Search name, tag, description…")
            .navigationTitle("Asset Library")
            .navigationSplitViewColumnWidth(min: 210, ideal: 260, max: 420)
        } detail: {
            if let id = selection, let asset = assets.first(where: { $0.id == id }) {
                DetailView(asset: asset,
                           isFavorite: favorites.contains(asset.name),
                           isArchived: archived.contains(asset.name),
                           onToggleFavorite: { toggleSet(&favorites, key: "favorites", name: asset.name) },
                           onToggleArchive: { toggleSet(&archived, key: "archived", name: asset.name) })
            } else {
                ContentUnavailableView("Select an asset",
                                       systemImage: "shippingbox",
                                       description: Text("Pick something from the library"))
            }
        }
        .onAppear {
            assets = RegistryParser.load()
            if selectedDomain.isEmpty { selectedDomain = Self.featuredTab }
        }
        .onChange(of: domains) { _, new in
            if !new.contains(selectedDomain) { selectedDomain = Self.featuredTab }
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

    private func toggleSet(_ set: inout Set<String>, key: String, name: String) {
        if set.contains(name) { set.remove(name) } else { set.insert(name) }
        UserDefaults.standard.set(Array(set), forKey: key)
    }

    private func row(for asset: Asset) -> some View {
        HStack {
            if favorites.contains(asset.name) {
                Image(systemName: "star.fill")
                    .font(.caption2)
                    .foregroundStyle(.yellow)
            }
            Text(asset.name)
                .foregroundStyle(archived.contains(asset.name) ? .tertiary : .primary)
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
