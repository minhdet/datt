let timerInterval;

async function loadProducts() {
  const res = await fetch("/api/accounts");
  const products = await res.json();
  document.getElementById("products").innerHTML = products
    .map(
      (p) => `
        <div class="card animate-pop" onclick="buy(${p.id})">
            <i>${p.icon}</i>
            <h3>${p.name}</h3>
            <div style="color:var(--p); font-weight:bold; font-size:1.3rem">${p.price.toLocaleString()}đ</div>
            <button style="margin-top:15px; width:100%; padding:10px; border-radius:12px; border:none; background:var(--p); color:white; font-weight:bold; cursor:pointer">MUA NGAY</button>
        </div>
    `,
    )
    .join("");
}

async function buy(id) {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accountId: id }),
  });
  const data = await res.json();

  document.getElementById("m-name").innerText = data.account.name;
  document.getElementById("m-price").innerText =
    data.account.price.toLocaleString() + "đ";
  document.getElementById("m-desc").innerText = data.description;
  document.getElementById("qr-img").src = data.vietqrUrl;

  document.getElementById("expired-overlay").classList.add("hidden");
  document.getElementById("qr-img").style.opacity = "1";
  document.getElementById("modal").classList.remove("hidden");

  startTimer(data.expiresIn);
}

function startTimer(seconds) {
  clearInterval(timerInterval);
  let time = seconds;
  const display = document.getElementById("timer");

  timerInterval = setInterval(() => {
    let mins = Math.floor(time / 60);
    let secs = time % 60;
    display.innerText = `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;

    if (--time < 0) {
      clearInterval(timerInterval);
      document.getElementById("expired-overlay").classList.remove("hidden");
      document.getElementById("qr-img").style.opacity = "0.1";
    }
  }, 1000);
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
  clearInterval(timerInterval);
}

loadProducts();
