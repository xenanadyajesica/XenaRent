function muatKatalog() {
  $("#memuat").show();
  $.ajax({
    url: "data/kendaraan.json",
    method: "GET",
    dataType: "json"
  })
    .done(function (data) {
      setKendaraan(data.kendaraan);
      $("#pesan-data").removeClass("galat").addClass("sukses").text("Data berhasil dimuat");
    })
    .fail(function () {
      $("#pesan-data")
        .removeClass("sukses")
        .addClass("galat")
        .html("<strong>Data gagal dimuat.</strong> Jalankan website lewat Live Server atau GitHub Pages.");
    })
    .always(function () {
      $("#memuat").hide();
    });
}

$(function () {
  muatKatalog();

  $(document).on("katalogdirender", function () {
    $(".kartu").hide().fadeIn(300);
  });

  $("#tombol-menu").click(function () {
    const terbuka = $("#menu-utama").toggleClass("terbuka").hasClass("terbuka");
    $(this).attr("aria-expanded", terbuka);
  });

  $(".nav-link").click(function () {
    $(".nav-link").removeClass("aktif");
    $(this).addClass("aktif");
    $("#menu-utama").removeClass("terbuka");
    $("#tombol-menu").attr("aria-expanded", false);
  });

  $(".judul-accordion").click(function () {
    const tombol = $(this);
    tombol.closest("article").find(".isi-accordion").slideToggle(300);
    tombol.toggleClass("terbuka");
    tombol.attr("aria-expanded", tombol.hasClass("terbuka"));
  });

  $("#nama").keyup(function () {
    const nama = $(this).val().trim();
    $("#sapaan").text(nama === "" ? "" : "Halo, " + nama + ". Lengkapi data di bawah ini.");
  });

  $("#grid-katalog").on("mouseenter", ".kartu", function () {
    $(this).addClass("disorot");
  });

  $("#grid-katalog").on("mouseleave", ".kartu", function () {
    $(this).removeClass("disorot");
  });

  $("#grid-katalog").on("click", ".tombol-pesan", function () {
    const id = $(this).data("id");
    $("#kendaraan").val(id).trigger("change");
    $("html, body").animate({ scrollTop: $("#pemesanan").offset().top - 80 }, 400);
    $("#nama").focus();
  });

  $("#isi-tabel").on("click", ".tombol-hapus", function () {
    if (!confirm("Hapus pesanan ini?")) {
      return;
    }
    const id = $(this).data("id");
    $(this).closest("tr").fadeOut(300, function () {
      $(this).remove();
      hapusPesanan(id);
    });
  });
});
