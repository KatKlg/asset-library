//
//  Registry.swift
//  Asset Library
//
//  Reads registry.md and the referenced source files straight from disk —
//  the app always shows the current state of the library, no build step.
//

import Foundation

struct AssetFile: Identifiable {
    var id: String { path }
    let path: String
    let name: String
    let code: String
    var lines: Int { code.components(separatedBy: "\n").count }
}

struct Asset: Identifiable {
    var id: String { name }
    let name: String
    let category: String
    var meta: [(key: String, value: String)] = []
    var files: [AssetFile] = []

    func metaValue(_ key: String) -> String? {
        meta.first(where: { $0.key == key })?.value
    }

    var description: String { metaValue("Description") ?? "" }
    var status: String { metaValue("Status") ?? "" }
    /// Donor template this asset was extracted from (web assets), "" for originals.
    var source: String { metaValue("Source") ?? "" }
    /// Curated starter set — broadly reusable across projects.
    var featured: Bool { metaValue("Featured") == "yes" }
    var tags: [String] {
        (metaValue("Tags") ?? "")
            .split(separator: ",")
            .map { $0.trimmingCharacters(in: .whitespaces) }
    }

    /// Package this asset ships in (e.g. "CatooUI · SwiftUI"), derived from file path.
    var package: String {
        let groupTitles = [
            "CatooUI": "CatooUI · SwiftUI", "PalDSP": "PalDSP · C++",
            "swiftui": "SwiftUI", "cpp": "C++", "web": "Web",
            "templates": "Templates", "assets": "Media Assets",
        ]
        guard let first = files.first?.path else { return "" }
        let parts = first.split(separator: "/").map(String.init)
        if parts.first == "packages", parts.count >= 2 { return groupTitles[parts[1]] ?? parts[1] }
        if parts.count > 1 { return groupTitles[parts[0]] ?? parts[0].capitalized }
        return ""
    }

    /// Primary grouping: Domain (UI, Audio, Web, …).
    /// Falls back to package-derived domain, then the registry section.
    var domain: String {
        if let d = metaValue("Domain"), !d.isEmpty { return d }
        if package.contains("PalDSP") || package == "C++" { return "Audio" }
        if !package.isEmpty { return "UI" }
        return category
    }

    /// Secondary grouping: Kind (Knobs, Meters, …), falling back to registry section.
    var kind: String {
        if let k = metaValue("Kind"), !k.isEmpty { return k }
        return category
    }

    /// Sidebar tree location: group = Domain, subgroup = Kind.
    var location: (group: String, subgroup: String) { (domain, kind) }
}

enum RegistryParser {
    static let libraryRoot = NSHomeDirectory() + "/.config/agents/assets-library"

    static func load() -> [Asset] {
        let registryURL = URL(fileURLWithPath: libraryRoot + "/registry.md")
        guard let text = try? String(contentsOf: registryURL, encoding: .utf8) else {
            return []
        }
        var assets: [Asset] = []
        var category = ""
        var current: Asset?

        func flush() {
            if var a = current {
                a.files = loadFiles(a.metaValue("File") ?? "")
                assets.append(a)
            }
            current = nil
        }

        for line in text.components(separatedBy: "\n") {
            if line.hasPrefix("## ") {
                flush()
                category = String(line.dropFirst(3)).trimmingCharacters(in: .whitespaces)
            } else if line.hasPrefix("### "), !category.isEmpty {
                flush()
                current = Asset(name: String(line.dropFirst(4))
                    .trimmingCharacters(in: .whitespaces), category: category)
            } else if line.hasPrefix("- **"), current != nil,
                      let keyEnd = line.range(of: "**:") {
                let key = String(line[line.index(line.startIndex, offsetBy: 4)..<keyEnd.lowerBound])
                let value = String(line[keyEnd.upperBound...]).trimmingCharacters(in: .whitespaces)
                current?.meta.append((key, value))
            }
        }
        flush()
        return assets
    }

    private static func loadFiles(_ raw: String) -> [AssetFile] {
        raw.split(separator: ",")
            .map { $0.trimmingCharacters(in: .whitespaces).trimmingCharacters(in: CharacterSet(charactersIn: "`")) }
            .filter { !$0.isEmpty }
            .map { rel in
                let url = URL(fileURLWithPath: libraryRoot + "/" + rel)
                let code = (try? String(contentsOf: url, encoding: .utf8)) ?? "(file not found in library)"
                return AssetFile(path: rel, name: url.lastPathComponent, code: code)
            }
    }
}
