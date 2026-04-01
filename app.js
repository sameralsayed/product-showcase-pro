(function () {
  const priceMap = {
    128: 799,
    256: 899,
    512: 1099
  };

  const finishCopy = {
    midnight: {
      title: "Nova One X, 128GB, Midnight Black",
      note: "A stealth matte finish with subtle graphite edges."
    },
    silver: {
      title: "Nova One X, 128GB, Glacier Silver",
      note: "A clean reflective finish with polished aluminum framing."
    },
    blue: {
      title: "Nova One X, 128GB, Ocean Blue",
      note: "A cool expressive finish with vivid color depth."
    },
    rose: {
      title: "Nova One X, 128GB, Rose Gold",
      note: "A warmer finish with soft metallic highlights."
    }
  };

  const state = {
    finish: "midnight",
    storage: "128"
  };

  function formatPrice(value) {
    return "$" + Number(value).toLocaleString("en-US");
  }

  function renderProduct() {
    const finish = finishCopy[state.finish];
    const baseTitle = finish.title.replace("128GB", state.storage + "GB");
    $("#priceValue").text(formatPrice(priceMap[state.storage]));
    $(".purchase-panel h2").text(baseTitle);
    $("#priceNote").text(finish.note + " Includes standard charger and one-year limited warranty.");
    $("#deviceFrame")
      .removeClass("finish-midnight finish-silver finish-blue finish-rose")
      .addClass("finish-" + state.finish);
    $("#actionMessage").text(
      "Selected " + finish.title.replace("128GB", state.storage + "GB") + ". Price updated instantly."
    );
  }

  function setActiveOption($group, selector, value) {
    $group.find(selector).removeClass("active");
    $group.find('[data-' + value.type + '="' + value.key + '"]').addClass("active");
  }

  $(function () {
    $("#finishOptions").on("click", ".option-pill", function () {
      state.finish = $(this).data("finish");
      $("#finishOptions .option-pill, #thumbList .thumb-card").removeClass("active");
      $(this).addClass("active");
      $('#thumbList .thumb-card[data-finish="' + state.finish + '"]').addClass("active");
      renderProduct();
    });

    $("#thumbList").on("click", ".thumb-card", function () {
      state.finish = $(this).data("finish");
      $("#thumbList .thumb-card, #finishOptions .option-pill").removeClass("active");
      $(this).addClass("active");
      $('#finishOptions .option-pill[data-finish="' + state.finish + '"]').addClass("active");
      renderProduct();
    });

    $("#storageOptions").on("click", ".option-pill", function () {
      state.storage = $(this).data("storage");
      $("#storageOptions .option-pill").removeClass("active");
      $(this).addClass("active");
      renderProduct();
    });

    $("#cartBtn").on("click", function () {
      $("#actionMessage").text(
        "Added Nova One X " + state.storage + "GB in " + state.finish + " to cart."
      );
    });

    $("#buyBtn").on("click", function () {
      $("#actionMessage").text(
        "Proceeding to checkout with Nova One X " + state.storage + "GB in " + state.finish + "."
      );
    });

    renderProduct();
  });
})();
