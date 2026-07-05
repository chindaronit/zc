// Small, dependency-free TOML helpers.
// Just enough to update a single [section] block of a config.toml file
// in place, and to read one back out for the provider forms.

function formatTomlValue(value) {
    if (typeof value === "boolean") {
        return String(value);
    } 
    if (typeof value === "number") {
        return String(value);
    } 

    // Strings get wrapped in quotes. Empty values still render as "".
    return `"${value ?? ""}"`;
}

// Replaces (or inserts) the body of a [sectionName] block with the given
// key/value pairs, preserving the rest of the file untouched.
export function upsertTomlSection(tomlText, sectionName, values) {
    const lines = tomlText.split("\n");
    const sectionHeader = `[${sectionName}]`;

    const startIndex = lines.findIndex(
        (line) => line.trim() === sectionHeader,
    );

    const body = Object.entries(values).map(
        ([key, value]) => `${key} = ${formatTomlValue(value)}`,
    );

    if (startIndex === -1) {
        // Section doesn't exist yet — append it at the end.
        const needsLeadingBlank = tomlText.length > 0 && !tomlText.endsWith("\n\n");

        return (
            tomlText.replace(/\n*$/, "\n") +
            (needsLeadingBlank ? "\n" : "") +
            [sectionHeader, ...body, ""].join("\n")
        );
    }

    // Find where this section's body ends (next section header or EOF).
    let endIndex = lines.length;
    for (let i = startIndex + 1; i < lines.length; i += 1) {
        if (/^\s*\[[^\]]+\]\s*$/.test(lines[i])) {
            endIndex = i;
            break;
        }
    }

    // Trim trailing blank lines from the old body so spacing stays tidy.
    let trimmedEnd = endIndex;
    while (
        trimmedEnd > startIndex + 1 &&
        lines[trimmedEnd - 1].trim() === ""
    ) {
        trimmedEnd -= 1;
    }

    const before = lines.slice(0, startIndex + 1);
    const after = lines.slice(endIndex);

    // Preserve a blank line separating this section from whatever follows,
    // unless we're already at the end of the file.
    const needsSeparator = after.length > 0 && after[0].trim() !== "";
    const spacer = needsSeparator ? [""] : [];

    return [...before, ...body, ...spacer, ...after].join("\n");
}

// Pulls key/value pairs back out of a [sectionName] block, if present.
export function readTomlSection(tomlText, sectionName) {

    const lines = tomlText.split("\n");
    const sectionHeader = `[${sectionName}]`;

    const startIndex = lines.findIndex(
        (line) => line.trim() === sectionHeader,
    );

    if (startIndex === -1) {
        return {};
    }

    const values = {};

    for (let i = startIndex + 1; i < lines.length; i += 1) {
        const line = lines[i];

        if (/^\s*\[[^\]]+\]\s*$/.test(line)) { break; }

        const kvMatch = line.match(/^\s*([A-Za-z0-9_.\-]+)\s*=\s*(.*)$/);
        if (!kvMatch) { continue; }

        const [, key, rawValue] = kvMatch;
        const trimmed = rawValue.trim();

        if (/^".*"$/.test(trimmed)) {
            values[key] = trimmed.slice(1, -1);
        } else if (trimmed === "true" || trimmed === "false") {
            values[key] = trimmed === "true";
        } else if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
            values[key] = Number(trimmed);
        } else {
            values[key] = trimmed;
        }
    }

    return values;
}
