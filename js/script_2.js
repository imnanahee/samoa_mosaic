$(document).ready(function() {
    updateClock();
    getTodayDateWithDay();

    setInterval(updateClock, 1000);

    $(".epsBtn").on('click', function() {
        var tabId = $(this).data("tab");

        // 모든 탭 비활성화 및 클릭된 탭 활성화
        $(".epsBtn").removeClass("active");
        $(this).addClass("active");

        // ajax로 내용 가져오기
        $.ajax({
            url: "eps_list.html",
            type: "GET",
            dataType: "html",
            success: function(data) {
                var epsId = $(data).find('#' + tabId);
                var epsContent = epsId.parent('.content').html();
                var epsContentDivWrap = '<div id=' +  tabId + '>' + epsContent + '</div>';
                $('.content').css('opacity', 0);

                setTimeout(function() {
                    $('.content').html(epsContentDivWrap);
                    $('.content').css('opacity', 1);
                }, 300);
            },
            error: function() {
                console.error('error fetching');
            }
        })
    })

    $('.eps .selectOption').on('click', function(e) {
        const optionList = $(this).children('.optionList');
        optionList.show();
        e.stopPropagation();
    })

    $('body').on('click', function(e) {
        if (!$(e.target).is('.optionList')) {
            $('.optionList').hide();
        }
    })
})

// 오늘 날짜와 요일을 가져오는 함수
function getTodayDateWithDay() {
    // 현재 시간을 가져와 사모아 시간으로 변환
    const currentTime = new Date();
    const samoaTime = new Date(currentTime - 1000*60*60*20);

    // 요일 추출
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayOfWeek = daysOfWeek[samoaTime.getDay()];

    // 년, 월, 일을 추출
    const year = samoaTime.getFullYear();
    const month = (samoaTime.getMonth() + 1).toString().padStart(2, '0');
    const day = samoaTime.getDate().toString().padStart(2, '0');

    // 날짜 표시
    const formattedWeek = year + '-' + month + '-' + day + ' ' + dayOfWeek;
    const formattedWeekDate = year + '.' + month + '.' + day

    $('.todayDateWithDay').text(formattedWeek);
    $('.todayDate').text(formattedWeekDate);
}

// 시간 업데이트 함수
function updateClock() {
    // 현재 시간을 가져와 사모아 시간으로 변환
    const currentTime = new Date();
    const samoaTime = new Date(currentTime - 1000*60*60*20);

    // 시, 분, 초를 추출
    let hours = samoaTime.getHours().toString().padStart(2, '0');
    let minutes = samoaTime.getMinutes().toString().padStart(2, '0');
    let seconds = samoaTime.getSeconds().toString().padStart(2, '0');

    // 시간을 표시
    const formattedTime = hours + ':' + minutes + ':' + '<span>' + seconds + '</span>';
    $('.currentTime').html(formattedTime);
}