document.addEventListener("DOMContentLoaded", () => {
  fetchAdminProducts();

  document
    .getElementById("add-product-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const icon = document.getElementById("p-icon").value;
      const name = document.getElementById("p-name").value;
      const price = document.getElementById("p-price").value;

      try {
        await fetch("/api/accounts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ icon, name, price }),
        });
        document.getElementById("add-product-form").reset();
        fetchAdminProducts();
      } catch (error) {
        alert("Lỗi khi thêm sản phẩm");
      }
    });
});

async function fetchAdminProducts() {
  try {
    const res = await fetch("/api/accounts");
    const products = await res.json();

    const tbody = document.getElementById("admin-product-list");
    tbody.innerHTML = products
      .map(
        (p) => `
            <tr>
                <td style="font-size: 24px;">${p.icon}</td>
                <td style="font-weight: 600;">${p.name}</td>
                <td style="color: var(--primary); font-weight: bold;">${p.price.toLocaleString("vi-VN")} đ</td>
                <td><button class="btn-delete" onclick="deleteProduct(${p.id})">Xóa</button></td>
            </tr>
        `,
      )
      .join("");
  } catch (error) {
    console.error("Lỗi tải sản phẩm:", error);
  }
}

async function deleteProduct(id) {
  if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
  try {
    await fetch(`/api/accounts/${id}`, {
      method: "DELETE",
    });
    fetchAdminProducts();
  } catch (error) {
    alert("Lỗi khi xóa sản phẩm");
  }
}
