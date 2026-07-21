export default async function getcsrftoken() {
    if (typeof document === "undefined") {
        return { value: undefined };
    }
    const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return { value: match ? decodeURIComponent(match[1]) : undefined };
}
