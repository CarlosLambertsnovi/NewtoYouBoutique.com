const colorMap = new Map([
    // Combinaties en specifieke tinten eerst
    ["multicolor", "meerkleurig"],
    ["multicolour", "meerkleurig"],
    ["multi-color", "meerkleurig"],
    ["multi-colour", "meerkleurig"],
    ["meerkleurig", "meerkleurig"],
    ["off-white", "crème"],
    ["off white", "crème"],
    ["gebroken wit", "crème"],
    ["rose gold", "goud"],
    ["roségoud", "goud"],

    // Blauw
    ["navy", "blauw"],
    ["denim", "blauw"],
    ["cobalt", "blauw"],
    ["kobalt", "blauw"],
    ["blue", "blauw"],
    ["blauw", "blauw"],

    // Groen en turquoise
    ["olive", "groen"],
    ["olijf", "groen"],
    ["khaki", "groen"],
    ["kaki", "groen"],
    ["sage", "groen"],
    ["mint", "groen"],
    ["green", "groen"],
    ["groen", "groen"],
    ["turquoise", "turquoise"],
    ["teal", "turquoise"],
    ["aqua", "turquoise"],

    // Rood, roze, paars en oranje
    ["burgundy", "rood"],
    ["bordeaux", "rood"],
    ["maroon", "rood"],
    ["red", "rood"],
    ["rood", "rood"],
    ["fuchsia", "roze"],
    ["pink", "roze"],
    ["roze", "roze"],
    ["lavender", "paars"],
    ["lavendel", "paars"],
    ["lilac", "paars"],
    ["lila", "paars"],
    ["violet", "paars"],
    ["purple", "paars"],
    ["paars", "paars"],
    ["coral", "oranje"],
    ["koraal", "oranje"],
    ["orange", "oranje"],
    ["oranje", "oranje"],

    // Geel, beige, crème en bruin
    ["mustard", "geel"],
    ["mosterd", "geel"],
    ["yellow", "geel"],
    ["geel", "geel"],
    ["beige", "beige"],
    ["sand", "beige"],
    ["zand", "beige"],
    ["ecru", "crème"],
    ["ivory", "crème"],
    ["ivoor", "crème"],
    ["cream", "crème"],
    ["crème", "crème"],
    ["cognac", "bruin"],
    ["chocolate", "bruin"],
    ["brown", "bruin"],
    ["bruin", "bruin"],

    // Zwart, wit, grijs en metallic kleuren
    ["black", "zwart"],
    ["zwart", "zwart"],
    ["white", "wit"],
    ["wit", "wit"],
    ["anthracite", "grijs"],
    ["antraciet", "grijs"],
    ["charcoal", "grijs"],
    ["grey", "grijs"],
    ["gray", "grijs"],
    ["grijs", "grijs"],
    ["gold", "goud"],
    ["goud", "goud"],
    ["silver", "zilver"],
    ["zilver", "zilver"],
    ["bronze", "brons"],
    ["brons", "brons"],
    ["copper", "koper"],
    ["koper", "koper"],
]);

export function normalizeColor(color) {
    if (typeof color !== "string") {
        return "";
    }

    const colorName = color.trim().toLowerCase();

    for (const [searchTerm, baseColor] of colorMap) {
        if (colorName.includes(searchTerm)) {
            return baseColor;
        }
    }

    return colorName;
}