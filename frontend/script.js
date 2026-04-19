const input = document.getElementById("imageInput");
const preview = document.getElementById("preview");

input.addEventListener("change", () => {
  const file = input.files[0];

  if (file) {
    const imageURL = URL.createObjectURL(file);
    preview.src = imageURL;
  }
});

async function handleUpload() {
  const input = document.getElementById("imageInput");
  const result = document.getElementById("result");

  const file = input.files[0];

  if (!file) {
    result.innerText = "Please upload an image first ⚠️";
    return;
  }

  result.innerText = "Sending to server... ⏳";

  // convert image to base64
  const reader = new FileReader();

  reader.onloadend = async () => {
    const base64Image = reader.result;

    try {
      const response = await fetch("http://localhost:8080/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64Image }),
      });

      const data = await response.json();

      // redirect with result
      window.location.href = `next.html?result=${encodeURIComponent(data.result)}`;
    } catch (error) {
      result.innerText = "Error connecting to server ❌";
    }
  };

  reader.readAsDataURL(file);
}
