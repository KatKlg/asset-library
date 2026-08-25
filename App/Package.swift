// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "AssetLibrary",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(path: "/Users/katiaklg/.config/agents/assets-library/packages/CatooUI")
    ],
    targets: [
        .executableTarget(
            name: "AssetLibrary",
            dependencies: [.product(name: "CatooUI", package: "CatooUI")]
        )
    ]
)
