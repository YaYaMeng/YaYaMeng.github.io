
function triggerAnimation(index) {

  //获取最外层列表
  var box_list = document.getElementsByClassName("box");
  const box = box_list[index];
  //获取下拉框
  var popup_list = document.getElementsByClassName('popup');
  var popup = popup_list[index];
  //下拉图片
  var msg_list = document.getElementsByClassName('popupTrigger');
  var msg = msg_list[index];
  //边框
  var border_list = document.getElementsByClassName('work');
  var border = border_list[index];

  // 移除之前的动画类，确保动画可以重复触发
  //box.classList.remove("expand", "collapse");

  // 强制浏览器重绘，使动画重置生效
  void box.offsetWidth;

  if (popup.style.display == "none" || popup.style.display == "") {

    // 重新添加动画类
    //box.classList.add("expand");
    popup.style.display = "block";
    // 重置高度并应用过渡
    box.style.height = '50';
    popup.style.height = 'auto';
    const contentHeight = 50 + popup.scrollHeight + 32;
    setTimeout(() => {
      box.style.height = `${contentHeight}px`;
    }, 10);



    msg.style.backgroundImage = "url('./img/叉号.png')";

    border.style.borderBottom = "1px dashed #BFBFBF";
    border.style.borderRadius = "5px";
  }
  else {
    popup.style.display = "none";
    // 重新添加动画类
    //box.classList.add("collapse");

    // 重置高度并应用过渡
    const contentHeight1 = '50';
    setTimeout(() => {
      box.style.height = `${contentHeight1}px`;
    }, 10);

    msg.style.backgroundImage = "url('./img/下拉.png')";

  }
}


//给work类增加点击事件
var works = document.getElementsByClassName('work');
console.log("hello");
for (let i = 0; i < works.length; i++) {
  works[i].addEventListener('click', function () {
    this.classList.toggle('active');
    console.log(i);
    triggerAnimation(i);
  });
}






const slider = document.getElementById('slider');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

let currentSlide = 0;
const totalSlides = 2;

// 向左滑动
leftBtn.addEventListener('click', () => {
  if (currentSlide === 0) {
    // 如果当前是第一项，切换到第二项
    currentSlide = 1;
  } else {
    // 如果当前是第二项，切换回第一项
    currentSlide = 0;
  }
  updateSlider();
});

// 向右滑动
rightBtn.addEventListener('click', () => {
  if (currentSlide === 0) {
    currentSlide = 1;
  } else {
    currentSlide = 0;
  }
  updateSlider();
});

function updateSlider() {
  // 计算需要移动的距离（每个li宽度为50%）
  // const translateX = -currentSlide * 50;
  // slider.style.transform = `translateX(${translateX}%)`;
  const translateX = -currentSlide * 190;
  slider.style.transform = `translateX(${translateX}px)`;
  // 更新按钮状态
  leftBtn.classList.toggle('btn_hidden', currentSlide === 0);
  if (currentSlide === 1) {
    leftBtn.style.display = "block"
  }
  rightBtn.classList.toggle('btn_hidden', currentSlide === 1);
}


//详情按钮
document.getElementById('details').addEventListener('click', function(){
    this.classList.toggle('active');
    //获取详情界面的高度
    var frame = document.getElementById("frame");
    //获取右边界面的样式
    var right = document.getElementById("right");
    //获取按钮的样式
    var btn = document.getElementById("details");
    //高度
    var height = frame.style.height;
    if(height == 0 || height == "0px")        //展开详情
    {
      frame.style.height = "90px";
      right.style.marginTop = "370px"
      btn.style.backgroundImage = "url('./img/叉号.png')";
    }
    else                                    //关闭详情
    {
      frame.style.height = 0;
      right.style.marginTop = "270px"
      btn.style.backgroundImage = "url('./img/详情.png')";
    }
});