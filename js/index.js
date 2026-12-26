// 语音盒主页逻辑（原混淆代码解混淆重写）

// 点击语录条目播放对应音频
var audio = document.querySelector(".music audio");
var lis = document.querySelectorAll("section ul li");
lis.forEach(function (li) {
  li.onclick = function () {
    audio.src = "./mp3/" + this.getAttribute("m") + ".mp3";
    audio.play();
    console.log(this.innerHTML);
  };
});

// 顶部菜单按钮：展开/收起分类菜单，播放开关音效
function str2() {
  var a = 0;
  var but = document.querySelector(".but");
  var menu = document.querySelector(".menu");
  but.onclick = function () {
    a++;
    if (a % 2) {
      audio.src = "./mp3/鸡汤来了.mp3";
      but.style.right = "100px";
      menu.style.right = "0";
    } else {
      audio.src = "./mp3/我走了.mp3";
      but.style.right = "0";
      menu.style.right = "-130px";
    }
    audio.play();
  };
}
str2();

// 分类菜单切换语录列表
function str3() {
  var menuItems = document.querySelectorAll(".menu>div");
  var lists = document.querySelectorAll("section>ul");
  for (var i = 0; i < lists.length; i++) {
    lists[i].style.display = "none";
  }
  lists[0].style.display = "flex";
  menuItems.forEach(function (item) {
    item.onclick = function () {
      console.log(this.getAttribute("m"));
      for (var i = 0; i < lists.length; i++) {
        lists[i].style.display = "none";
      }
      lists[this.getAttribute("m")].style.display = "flex";
    };
  });
}
str3();

// 新年倒计时
function str4() {
  var djs = document.querySelector("header>.djs");
  var now = new Date();
  var target = new Date("2025,1,29");
  var diff = target - now;
  var days = parseInt(diff / (1000 * 60 * 60 * 24));
  var hours = parseInt((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = parseInt((diff % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = parseInt(((diff % (1000 * 60 * 60)) % (1000 * 60)) / 1000);
  djs.innerHTML = days + "天" + hours + "时" + minutes + "分" + seconds + "秒";
}
setInterval(str4, 1000);

// 小白兔按钮：展开/收起新年专区面板
function str5() {
  var newyear = document.querySelector(".newyear");
  var butn = document.querySelector(".butn");
  var poin = document.querySelector(".poin");
  var but = document.querySelector(".but");
  var menu = document.querySelector(".menu");
  var a = 0;
  butn.onclick = function () {
    a++;
    if (a % 2) {
      newyear.style.right = "0";
      but.style.right = "0";
      but.style.display = "none";
      menu.style.right = "-130px";
      poin.innerHTML = "点我关闭";
    } else {
      newyear.style.right = "-100%";
      but.style.right = "0";
      but.style.display = "block";
      menu.style.right = "-130px";
      poin.innerHTML = "进入新年专区";
    }
  };
}
str5();
