// Analiz edəcəyimiz giriş cəhdləri siyahısı
const loginLogs = [
    { ip: "192.168.1.1", user: "admin", status: "failed", timestamp: "2023-10-01 10:00:01" },
    { ip: "192.168.1.1", user: "admin", status: "failed", timestamp: "2023-10-01 10:00:05" },
    { ip: "10.0.0.5",    user: "user1", status: "success", timestamp: "2023-10-01 10:00:10" },
    { ip: "192.168.1.1", user: "admin", status: "failed", timestamp: "2023-10-01 10:00:15" },
    { ip: "192.168.1.1", user: "admin", status: "failed", timestamp: "2023-10-01 10:00:20" },
    { ip: "192.168.1.1", user: "admin", status: "failed", timestamp: "2023-10-01 10:00:25" },
    { ip: "192.168.1.1", user: "admin", status: "success", timestamp: "2023-10-01 10:00:30" }
];







// Uğursuz cəhdləri saymaq üçün boş bir "anbar" yaradırıq
let failedAttempts = {}; 

// Dövr: Siyahıdakı hər bir logu tək-tək yoxlayırıq
for (let i = 0; i < loginLogs.length; i++) {
    let log = loginLogs[i]; // Hazırkı log sətri

    // Əgər giriş uğursuzdursa (status "failed" idisə)
    if (log.status === "failed") {
        let ip = log.ip; // Həmin logdakı IP ünvanını götürürük

        // Əgər bu IP-ni ilk dəfə görürüksə, sayğacı 1-dən başla
        if (!failedAttempts[ip]) {
            failedAttempts[ip] = 1;
        } else {
            // Əgər artıq siyahıda varsa, sayını 1 artır
            failedAttempts[ip]++;
        }

        // İndi isə yoxlayaq: Limit keçildimi?
        if (failedAttempts[ip] >= 5) {
            console.log("DIQQƏT: Brute-force hücumu təyin edildi! IP:", ip);
        }
    }
}