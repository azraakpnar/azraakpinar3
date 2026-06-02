document.addEventListener("DOMContentLoaded", () => {

    // 1. Ürün Detay: Sepete Ekle
    const btnSepeteEkle = document.getElementById("btn-sepete-ekle");
    if (btnSepeteEkle) {
        btnSepeteEkle.addEventListener("click", function() {
            const urunAdi = this.getAttribute("data-urun");
            alert(urunAdi + " sepetinize eklendi! Sepet sayfasına yönlendiriliyorsunuz.");
            window.location.href = "sepet.html";
        });
    }

    // 2. Sepet İşlemleri: Adet Güncelleme
    const miktarGirdileri = document.querySelectorAll(".item-quantity");
    miktarGirdileri.forEach(girdi => {
        girdi.addEventListener("change", function() {
            const birimFiyat = parseFloat(this.getAttribute("data-fiyat"));
            const adet = parseInt(this.value);
            
            if (adet < 1 || isNaN(adet)) {
                this.value = 1;
                return;
            }
            
            const yeniToplam = birimFiyat * adet;
            const satir = this.closest(".cart-item");
            satir.querySelector(".item-total").innerText = yeniToplam + " TL";
            sepetiHesapla();
        });
    });

   // 3. Sepet İşlemleri: Ürün Silme
    const silButonlari = document.querySelectorAll(".remove-btn");
    silButonlari.forEach(buton => {
        buton.addEventListener("click", function() {
            this.closest(".cart-item").remove();
            sepetiHesapla();
        });
    });

    // 4. Sepet İşlemleri: Siparişi Tamamla
    const siparisButonu = document.getElementById("checkout-btn");
    if (siparisButonu) {
        siparisButonu.addEventListener("click", () => {
            alert("Siparişiniz başarıyla alındı! Afiyet olsun.");
        });
    }

    // 5. İletişim Formu Kontrolü
    const iletisimFormu = document.getElementById("iletisim-formu");
    if (iletisimFormu) {
        iletisimFormu.addEventListener("submit", function(event) {
            event.preventDefault();
            const isim = document.getElementById("name").value;
            alert("Teşekkürler " + isim + ", mesajınız başarıyla Serap Hanım'a iletildi!");
            this.reset();
        });
    }

    // Genel Toplam Hesaplama Fonksiyonu
    function sepetiHesapla() {
        let genelToplam = 0;
        document.querySelectorAll(".cart-item").forEach(satir => {
            const toplamMetni = satir.querySelector(".item-total").innerText;
            genelToplam += parseFloat(toplamMetni.replace(" TL", ""));
        });
        const toplamAlan = document.getElementById("cart-grand-total");
        if(toplamAlan) {
            toplamAlan.innerText = genelToplam + " TL";
        }
    }
});