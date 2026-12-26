$(function(){
  $("#menu").on("click",function(){$("#nav").toggleClass("show");});
  // Typing effect on the home page
  var $r=$("#role");if($r.length){var t=$r.text(),i=0;$r.text("");var h=setInterval(function(){$r.text(t.slice(0,++i));if(i>=t.length)clearInterval(h);},45);}
  // Animated counters
  $("[data-to]").each(function(){var $b=$(this),to=+$b.data("to");$({n:0}).animate({n:to},{duration:1200,step:function(v){$b.text(Math.floor(v));},complete:function(){$b.text(to);}});});
  // Skills accordion
  $(".acc h3").on("click",function(){$(this).toggleClass("open").next(".panel").slideToggle(200);});
  $(".acc h3").first().addClass("open").next(".panel").show();
  // Project filter
  $(".f").on("click",function(){var f=$(this).data("f");$(".f").removeClass("on");$(this).addClass("on");
    $(".card").each(function(){var show=f==="all"||$(this).data("cat")===f;$(this).toggle(show);});});
  // Contact form validation
  $("#cf").on("submit",function(ev){ev.preventDefault();var n=$.trim($("#n").val()),e=$.trim($("#e").val()),m=$.trim($("#m").val()),msg="";
    $("input,textarea").removeClass("bad");
    if(!n){msg="Enter your name.";$("#n").addClass("bad");}
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){msg="Enter a valid email address.";$("#e").addClass("bad");}
    else if(m.length<10){msg="Write a message of at least 10 characters.";$("#m").addClass("bad");}
    $("#err").text(msg);if(!msg){$("#cf").slideUp();$("#ok").show();}});
});
