
#  Brute-Force IP Tracker 

Bu layihə, JavaScript vasitəsilə daxil olan giriş loglarını analiz edərək şübhəli IP ünvanlarını təsbit edən sadə bir monitorinq alətidir. Skript xüsusilə eyni IP-dən gələn ardıcıl uğursuz cəhdləri izləyir.

---

##  İşləmə Mexanizmi

Skript `loginLogs` massivindəki hər bir obyekti tək-tək analiz edir:
1.  **Status Yoxlaması:** Yalnız `status: "failed"` olan loglar nəzərə alınır.
2.  **IP İzləmə:** Hər bir unikal IP ünvanı üçün uğursuz cəhd sayğacı yaradılır.
3.  **Hücum Təyini:** Əgər eyni IP-dən gələn uğursuz cəhdlərin sayı **5-ə** çatarsa (və ya keçərsə), sistem avtomatik olaraq həmin IP-ni "Brute-force hücumu" kimi qeyd edir.

---

##  Data Strukturu (Log Formatı)

Skript aşağıdakı formatda olan JSON tipli məlumatlarla işləyir:

```javascript
{ 
  ip: "192.168.1.1", 
  user: "admin", 
  status: "failed", 
  timestamp: "2023-10-01 10:00:01" 
}
```

---

##  İstifadə Qaydası

1.  **Mühit:** Skriptin işləməsi üçün kompyuterinizdə [Node.js](https://nodejs.org/) quraşdırılmalıdır.
2.  **İşə salma:**
    Terminalda skriptin olduğu qovluğa keçid edin və aşağıdakı komandanı yazın:
    ```bash
    node brute_force_detector.js
    ```

3.  **Nümunə Konsol Çıxışı:**
    ```text
    DIQQƏT: Brute-force hücumu təyin edildi! IP: 192.168.1.1
    ```

---

##  Texniki Detallar

* **Dil:** JavaScript (ES6+)
* **Məntiq:** Hash-map (Object) əsaslı sayğac sistemi.
* **Limit:** 5 uğursuz cəhd (Skript daxilində `failedAttempts[ip] >= 5` hissəsindən dəyişdirilə bilər).

---

##  Fayllar
* `brute_force_detector.js`: Əsas analiz kodları və nümunə log datası.

---

##  Xəbərdarlıq (Disclaimer)
Bu skript təhsil məqsədlidir. Real sistemlərdə tətbiq edərkən məlumatların bazadan və ya canlı log fayllarından oxunması üçün əlavə modullar (məsələn: `fs` modulu) tələb oluna bilər.
```

