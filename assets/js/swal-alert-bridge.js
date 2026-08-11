/**
 * 브라우저 기본 alert() 를 SweetAlert2 로 대체한다.
 * sweetalert2.js 를 먼저 로드한 뒤 이 파일을 붙인다.
 */
(function (w) {
  if (!w) return;
  var S = w.Swal || w.Sweetalert2;
  if (typeof S !== "function" || typeof S.fire !== "function") return;
  var nativeAlert = w.alert;
  w.alert = function (message) {
    var text = message == null ? "" : String(message);
    try {
      return S.fire({
        text: text,
        icon: "info",
        confirmButtonText: "확인",
        width: "28em"
      });
    } catch (e) {
      return nativeAlert.call(w, text);
    }
  };
})(typeof window !== "undefined" ? window : this);
