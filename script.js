function firstWord(str) {
    if (!str) {
        return "";
    }
    const trimmed = str.trim();
    if (!trimmed) {
        return "";
    }
    const spaceIndex = trimmed.indexOf(" ");
    if (spaceIndex === -1) {
        return trimmed;
    }
    return trimmed.substring(0, spaceIndex);
}