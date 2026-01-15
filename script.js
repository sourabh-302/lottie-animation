const btn = document.getElementById("btn");
    const container = document.getElementById("animation");
    let loadingAnim;

    btn.addEventListener("click", () => {
      btn.disabled = true;
      btn.innerText = "Loading...";
      container.style.display = "block";
 
      loadingAnim = lottie.loadAnimation({
        container: container,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "https://assets10.lottiefiles.com/packages/lf20_usmfx6bp.json"
      });

    
      setTimeout(() => {
        loadingAnim.destroy();

        lottie.loadAnimation({
          container: container,
          renderer: "svg",
          loop: false,
          autoplay: true,
          path: "https://assets1.lottiefiles.com/packages/lf20_jbrw3hcz.json"
        });

        btn.innerText = "Success ✔";
      }, 3000);
    });