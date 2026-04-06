document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('rujukanForm');
    const previewBtn = document.getElementById('previewBtn');
    const previewModal = document.getElementById('previewModal');
    const closeModal = document.querySelector('.close');
    const sendWA = document.getElementById('sendWA');
    const editBtn = document.getElementById('editBtn');
    const previewContent = document.getElementById('previewContent');
    const rsTujuan = document.getElementById('rsTujuan');

    // Auto fill tanggal hari ini
    document.getElementById('tglRujukan').valueAsDate = new Date();

    // Handle RS Lainnya
    rsTujuan.addEventListener('change', function() {
        if (this.value === 'Lainnya') {
            const input = prompt('Masukkan nama RS tujuan:');
            if (input) {
                this.value = input;
            } else {
                this.value = '';
            }
        }
    });

    // Format NIK
    document.getElementById('nik').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 16);
    });

    // Format No HP
    document.getElementById('noHp').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9+]/g, '').slice(0, 15);
        if (this.value && !this.value.startsWith('0') && !this.value.startsWith('+62')) {
            this.value = '0' + this.value;
        }
    });

    // Preview
    previewBtn.addEventListener('click', function() {
        if (form.checkValidity()) {
            generatePreview();
            previewModal.style.display = 'block';
        } else {
            form.reportValidity();
        }
    });

    // Close modal
    closeModal.addEventListener('click', function() {
        previewModal.style.display = 'none';
    });

    editBtn.addEventListener('click', function() {
        previewModal.style.display = 'none';
    });

    // Kirim WA dari modal
    sendWA.addEventListener('click', sendToWhatsApp);

    // Submit form
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (form.checkValidity()) {
            sendToWhatsApp();
        } else {
            form.reportValidity();
        }
    });

    // Close modal on outside click
    window.addEventListener('click', function(e) {
        if (e.target === previewModal) {
            previewModal.style.display = 'none';
        }
    });

    function generatePreview() {
        const data = getFormData();
        let html = `
            <div style="text-align: center; margin-bottom: 30px;">
                <h2 style="color: #2c3e50; margin-bottom: 10px;">SURAT RUJUKAN RAWAT INAP</h2>
                <p style="color: #7f8c8d; font-size: 0.9em;">${new Date().toLocaleDateString('id-ID')}</p>
            </div>
        `;

        html += `
            <div class="info-row">
                <strong>Nama Pasien:</strong>
                <span>${data.namaPasien}</span>
            </div>
            <div class="info-row">
                <strong>NIK:</strong>
                <span>${data.nik}</span>
            </div>
            <div class="info-row">
                <strong>Umur/Jenis Kelamin:</strong>
                <span>${data.umur || '-'} thn / ${data.jenisKelamin || '-'}</span>
            </div>
            <div class="info-row">
                <strong>Alamat:</strong>
                <span>${data.alamat || '-'}</span>
            </div>
            <div class="info-row">
                <strong>No. HP:</strong>
                <span>${data.noHp}</span>
            </div>
        `;

        html += `
            <h3 style="margin-top: 25px;">Klinik/Dokter Asal</h3>
            <div class="info-row">
                <strong>Klinik:</strong>
                <span>${data.klinikAsal}</span>
            </div>
            <div class="info-row">
                <strong>Dokter:</strong>
                <span>${data.dokterAsal} (${data.spesialisAsal || '-'})</span>
            </div>
            <div class="info-row" style="border-bottom: none;">
                <strong>Catatan:</strong>
                <span>${data.catatanAsal || '-'}</span>
            </div>
        `;

        html += `
            <h3 style="margin-top: 25px;">Rujukan</h3>
            <div class="info-row">
                <strong>RS Tujuan:</strong>
                <span>${data.rsTujuan}</span>
            </div>
            <div class="info-row">
                <strong
