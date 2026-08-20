$(function() {
  $("a").click(function() {
    let dis = $(this).html() - 1;
    $("#sections").animate( {
      "left": dis * -700 + "px"
    }, 400);

    $("body").css(
      "background-position", dis * -30 + "px 100%"
    );
    $("#bg1").css(
      "background-position", dis * -160 + "px 100%"
    );
    $("#bg2").css(
      "background-position", dis * -700 + "px 100%"
    );

    $(".current").removeClass("current");
    $(this).addClass("current");

    return false;
  });
});