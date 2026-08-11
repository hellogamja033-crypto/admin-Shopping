

/**
 * UTC 날짜를 KST 기준으로 변환
 * @param {string|Date} utcDate - UTC 시간 문자열 또는 Date 객체
 * @returns {string} - KST 기준 날짜 'YYYY-MM-DD' 또는 'MM-DD'
 */
function utcToKst(utcDate, format = 'YYYY-MM-DD') {
    const d = new Date(utcDate);

    // 한국시간: UTC + 9
    const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);

    const yyyy = kst.getFullYear();
    const mm = String(kst.getMonth() + 1).padStart(2, '0');
    const dd = String(kst.getDate()).padStart(2, '0');

    if (format === 'MM-DD') {
        return `${mm}-${dd}`;
    }
    return `${yyyy}-${mm}-${dd}`;
}

/**
 * UTC 시간을 KST 기준으로 변환
 * @param {string|Date} utcDate - UTC 시간 문자열 또는 Date 객체
 * @param {string} format - 출력 포맷 ('YYYY-MM-DD HH:mm:ss' or 'MM-DD HH:mm:ss')
 * @returns {string} - KST 기준 날짜 및 시간 문자열
 */
function utcToKstFull(utcDate, format = 'YYYY-MM-DD HH:mm:ss') {
    if (utcDate == null)
        return "";
    const d = new Date(utcDate);

    // 한국 시간: UTC + 9시간
    const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);

    const yyyy = kst.getFullYear();
    const mm = String(kst.getMonth() + 1).padStart(2, '0');
    const dd = String(kst.getDate()).padStart(2, '0');
    const hh = String(kst.getHours()).padStart(2, '0');
    const min = String(kst.getMinutes()).padStart(2, '0');
    const ss = String(kst.getSeconds()).padStart(2, '0');

    if (format === 'MM-DD HH:mm:ss') {
        return `${mm}-${dd} ${hh}:${min}:${ss}`;
    }
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

function formatDate(ndate) {
    var d = new Date(ndate),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();

    if (month.length < 2)
        month = '0' + month;
    if (day.length < 2)
        day = '0' + day;

    return [year, month, day].join('-');
}
function formatGetMonth(ndate) {
    var d = new Date(ndate),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();

    return month;
}
function GetFormattedDate(date) {
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    var day = ("0" + (date.getDate())).slice(-2);
    var year = date.getFullYear();
    var hour = ("0" + (date.getHours())).slice(-2);
    var min = ("0" + (date.getMinutes())).slice(-2);
    var seg = ("0" + (date.getSeconds())).slice(-2);
    return month + "-" + day + " " + hour + ":" + min + ":" + seg;
}

function GetDateName(today) {
    var day = today.getDay();  // 요일
    var dayName = "월요일";
    switch (day) {
        case 1:
            dayName = "월요일";
            break;
        case 2:
            dayName = "화요일";
            break;
        case 3:
            dayName = "수요일";
            break;
        case 4:
            dayName = "목요일";
            break;
        case 5:
            dayName = "금요일";
            break;
        case 6:
            dayName = "토요일";
            break;
        case 7:
            dayName = "일요일";
            break;
    }
    return dayName;
}
function timerRequests() {
    var isRtl = $('html').attr('data-textdirection') === 'rtl';

    $.get("/Dashboard/GetTimerData", function (data) {
        if (data == "" || data == null || data == undefined || data == "-1") {
            var t = new Date();
            var today = t.toISOString();
            console.log(today + " ________ OFF");
            return;
        }

        data = $.parseJSON(data);
        $("#agentBalance").text(data.agentBalance);
        $("#agentRollmoney").text(data.agentRollMoney);
        $("#userAlMoney").text(data.userMoneySum);
        $("#userRollMoney").text(data.userRollMoneySum);

        $("#badage_UserDepositCnt").text(data.userDepositCnt);
        $("#badage_UserWithDrawCnt").text(data.userWithdrawCnt);
        $("#nav_despositReq_num").text(data.userDepositCnt);
        $("#nav_withdrawReq_num").text(data.userWithdrawCnt);

        $("#badage_AgentDepositDrawCnt").text(data.agentDepositCnt);
        $("#badage_AgentWithDrawCnt").text(data.agentWithdrawCnt);
        $("#nav_agentdespositReq_num").text(data.agentDepositCnt);
        $("#nav_agentwithdrawReq_num").text(data.agentWithdrawCnt);

        $("#nav_customer_num").text(data.userNoticeCnt);
        $("#badage_customerCnt").text(data.userNoticeCnt);

        $("#badage_UserOnlineCnt").text(data.userOnlineCnt);

        
        $("#nav_UserNoticeCnt").text(data.userNoticeCnt);
        $("#badage_UserNoticeCnt").text(data.userNoticeCnt);

        $("#nav_newplayer_num").text(data.newregisterCnt);

        $("#rollMoneyChangeReqCnt").text(data.rollMoneyChangeReqCnt);
        $("#nav_rollMoneyChangeReqCnt_num").text(data.rollMoneyChangeReqCnt);

        $("#nav_onlinePlayer_num").text(data.userOnlineCnt);

        if (data.agentDepositCnt == 0)
            $("#nav_agentdespositReq_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        else
            $("#nav_agentdespositReq_num_mobile").removeClass("bg-warning").addClass("bg-danger");

        if (data.agentRollMoneyChangeReqCnt == 0) {
            $("#agentRollMoneyChangeReqCnt").hide();
            $("#nav_agentRollMoneyChangeReqCnt_num").hide();
        }
        else {
            $("#agentRollMoneyChangeReqCnt").show();
            $("#nav_agentRollMoneyChangeReqCnt_num").show();
        }

        if (data.userOnlineCnt == 0) {
            $("#nav_onlinePlayer_num").hide();
            $("#nav_onlinePlayer_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#nav_onlinePlayer_num").show();
            $("#nav_onlinePlayer_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.rollMoneyChangeReqCnt == 0) {
            $("#rollMoneyChangeReqCnt").hide();
            $("#nav_rollMoneyChangeReqCnt_num").hide();
        }
        else {
            $("#rollMoneyChangeReqCnt").show();
            $("#nav_rollMoneyChangeReqCnt_num").show();
        }
        if (data.userDepositCnt == 0) {
            $("#badage_UserDepositCnt").hide();
            $("#nav_despositReq_num").hide();
            $("#nav_despositReq_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#badage_UserDepositCnt").show();
            $("#nav_despositReq_num").show();
            $("#nav_despositReq_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.userWithdrawCnt == 0) {
            $("#badage_UserWithDrawCnt").hide();
            $("#nav_withdrawReq_num").css('display', 'none');
            $("#nav_withdrawReq_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#badage_UserWithDrawCnt").show();
            $("#nav_withdrawReq_num").css('display', 'block');
            $("#nav_withdrawReq_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.agentDepositCnt == 0) {
            $("#badage_AgentDepositDrawCnt").hide();
            $("#nav_agentdespositReq_num").hide();
            $("#nav_agentdespositReq_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#badage_AgentDepositDrawCnt").show();
            $("#nav_agentdespositReq_num").show();
            $("#nav_agentdespositReq_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.agentWithdrawCnt == 0) {
            $("#badage_AgentWithDrawCnt").hide();
            $("#nav_agentwithdrawReq_num").hide();
            $("#nav_agentwithdrawReq_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#badage_AgentWithDrawCnt").show();
            $("#nav_agentwithdrawReq_num").show();
            $("#nav_agentwithdrawReq_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.userNoticeCnt == 0) {
            $("#badage_UserNoticeCnt").hide();
            $("#nav_UserNoticeCnt").hide();
        }
        else {
            $("#badage_UserNoticeCnt").show();
            $("#nav_UserNoticeCnt").show();
        }

        if (data.agentNoticeCnt == 0) {
            $("#nav_customer_num").hide();
            $("#badage_customerCnt").hide();
            $("#nav_customer_num_mobile").removeClass("bg-danger").addClass("bg-warning");
        }
        else {
            $("#nav_customer_num").show();
            $("#badage_customerCnt").show();
            $("#nav_customer_num_mobile").removeClass("bg-warning").addClass("bg-danger");
        }

        if (data.newregisterCnt == 0) {
            $("#nav_newplayer_num").hide();
        }
        else {
            $("#nav_newplayer_num").show();
        }

        if (data.agentDepositCnt > 0 || data.agentWithdrawCnt > 0 || data.userDepositCnt > 0 || data.userWithdrawCnt > 0 || data.contactUnreadFlag > 0) {
            if (data.agentDepositCnt > 0) {
                playAudio("../assets/sound/alam_3.mp3");
            }
            else if (data.agentWithdrawCnt > 0) {
                playAudio("../assets/sound/alam_3.mp3");
            }
            else if (data.userDepositCnt > 0) {
                playAudio("../assets/sound/alam_4.mp3");
            }
            else if (data.userWithdrawCnt > 0) {
                playAudio("../assets/sound/alam_1.mp3");
            }
            else if (data.contactUnreadFlag > 0) {
                playAudio("../assets/sound/alam_2.mp3");
            }
        }
    });
  
}
var audioPermissionGranted = false;
// 오디오 재생 함수
function playAudio(audioPath) {
    if (!audioPermissionGranted) return; // 오디오 권한이 부여되지 않았으면 재생하지 않음

    var audio1 = new Audio(audioPath);
    audio1.loop = false;  // 반복재생하지 않음
    audio1.volume = 1;    // 음량 설정
    audio1.play();        // 음원 재생

    setTimeout(function () { // 10초 후 음원 일시정지
        audio1.pause();
    }, 10000);
}




function getBadageImg(idx) {
    var imgName = "";

    if (idx < 10)
        imgName += "0" + idx;
    else
        imgName = idx;

    var badageUrl = "/assets/img/levelGif/rank_" + imgName + ".gif";

    return badageUrl;
}
function getCategoryIdx(categoryName) {

    for (var i = 0; i < categoryNameList.length; i++) {
        if (categoryNameList[i] == categoryName) {
            return i;
            break;
        }
    }

    return 0;
}


function GetGameStyle(provider_id) {
    var gStyle = "라이브"
    if (provider_id == "1")
        gStyle = "슬롯"
    else if (provider_id == "pragmatic_casino")
        gStyle = "라이브"
    else if (provider_id == "2")
        gStyle = "슬롯"
    else if (provider_id == "3")
        gStyle = "슬롯"
    else if (provider_id == "4")
        gStyle = "슬롯"
    else if (provider_id == "5")
        gStyle = "슬롯"
    else if (provider_id == "6")
        gStyle = "라이브"
    else if (provider_id == "7")
        gStyle = "슬롯"
    else if (provider_id == "9")
        gStyle = "슬롯"
    else if (provider_id == "10")
        gStyle = "라이브"
    else if (provider_id == "11")
        gStyle = "라이브"
    else if (provider_id == "12")
        gStyle = "라이브"
    else if (provider_id == "13")
        gStyle = "라이브"
    else if (provider_id == "14")
        gStyle = "슬롯"
    else {
        gStyle = "라이브"
    }
    return gStyle;
}

function GetGameKrName(provider_id) {
    var krName = "";
    if (provider_id == "1")
        krName = "플라그마틱 슬롯";
    else if (provider_id == "1")
        krName = "플라그마틱 카지노";
    else if (provider_id == "2")
        krName = "CQ9 슬롯";
    else if (provider_id == "3")
        krName = "PG소프트 슬롯";
    else if (provider_id == "4")
        krName = "부운고 슬롯";
    else if (provider_id == "5")
        krName = "플레이엔고 슬롯";
    else if (provider_id == "6")
        krName = "에볼루션 카지노";
    else if (provider_id == "7")
        krName = "하바네로 슬롯";
    else if (provider_id == "9")
        krName = "질리 슬롯";
    else if (provider_id == "10")
        krName = "드림게이밍 카지노";
    else if (provider_id == "11")
        krName = "PLAYACE 카지노";
    else if (provider_id == "12")
        krName = "에볼루션(H) 카지노";
    else if (provider_id == "13")
        krName = "마이크로 게이밍 카지노";
    else if (provider_id == "14")
        krName = "EGT 슬롯";
    else {
        krName = "";
    }
    return krName;
}