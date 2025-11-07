document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('msgForm');
  const resultBox = document.getElementById('resultBox');
  const currentTime = document.getElementById('currentTime');
  const updateTime = () => currentTime.textContent = new Date().toLocaleString();
  updateTime(); setInterval(updateTime, 1000);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      dob: form.dob.value,
      gender: form.gender.value,
      message: form.message.value.trim(),
      time: new Date().toLocaleString()
    };
    if (!data.name || !data.message){
      alert('Nama dan Pesan wajib diisi.');
      return;
    }
    resultBox.innerText = [
      `Nama : ${data.name}`,
      `Tanggal Lahir : ${data.dob || '(tidak diisi)'}`,
      `Jenis Kelamin : ${data.gender}`,
      `Pesan : ${data.message}`,
      `Waktu : ${data.time}`
    ].join('\n');
    form.message.value = '';
  });
});
