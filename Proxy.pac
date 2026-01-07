function FindProxyForURL(url, host) {
    // اگر کالی روشن بود از پروکسی رد شو، در غیر این صورت مستقیم
    return "PROXY Apple-security-check.duckdns.org:8080; DIRECT";
}
