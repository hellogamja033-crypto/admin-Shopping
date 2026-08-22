/**
 * icheck-bootstrap 마크업으로 체크박스/라디오 정리
 * 요구: input 이 먼저, 그 다음 label(for=id) — CSS 선택자와 일치
 */
(function ($) {
    function uniqueId($input) {
        var id = $input.attr("id");
        if (id && id.length) return id;
        id = "icheck_" + ($input.attr("name") || "cb").replace(/[\[\]]/g, "_") + "_" + Math.random().toString(36).slice(2, 10);
        $input.attr("id", id);
        return id;
    }

    function shouldSkip($input) {
        if (!$input.length) return true;
        if ($input.closest('[class*="icheck-"]').length) return true;
        if ($input.closest(".apm-check, .apm-ck-ui, .preg-preview, .preg-flags, .preg-flag, .brm-check, .pva-check, .prv-check").length) return true;
        if ($input.hasClass("apm-ck") || $input.hasClass("apm-row-ck") || $input.hasClass("preg-ck") || $input.hasClass("brm-ck") || $input.hasClass("pva-ck") || $input.hasClass("prv-ck") || $input.hasClass("paq-ck") || $input.hasClass("swm-ck") || $input.hasClass("csf-ck") || $input.hasClass("cfm-ck")) return true;
        if ($input.closest(".sidebar-wrapper, .note-editor, .cke, .xdsoft_datetimepicker, iframe").length) return true;
        var t = ($input.attr("type") || "").toLowerCase();
        if (t !== "checkbox" && t !== "radio") return true;
        return false;
    }

    function upgrade($input) {
        if (shouldSkip($input)) return;

        var $parent = $input.parent();

        /* <label><input>텍스트</label> 또는 <label><input><span>텍스트</span></label> */
        if ($parent.is("label")) {
            var id = uniqueId($input);
            var $clone = $parent.clone();
            $clone.find("input, select, textarea").remove();
            var labelText = $.trim($clone.text());
            if (!labelText) labelText = $.trim($parent.attr("title") || $parent.attr("aria-label") || "");
            var $wrap = $('<div class="icheck-primary icheck-inline"></div>');
            $input.detach();
            $wrap.append($input);
            $wrap.append($("<label></label>").attr("for", id).text(labelText));
            $parent.replaceWith($wrap);
            return;
        }

        var id = uniqueId($input);
        var $next = $input.next();
        if ($next.is("label") && $next.attr("for") === id) {
            if (!$input.parent().is('[class*="icheck-"]'))
                $input.add($next).wrapAll('<div class="icheck-primary icheck-inline"></div>');
            return;
        }

        /* 다른 위치에 같은 for 의 label 이 있으면 중복 for 방지를 위해 건드리지 않음 */
        if ($('label[for="' + id + '"]').length) return;

        $input.after($("<label></label>").attr("for", id));
        var $lab = $input.next("label");
        if (!$input.parent().is('[class*="icheck-"]'))
            $input.add($lab).wrapAll('<div class="icheck-primary icheck-inline"></div>');
    }

    $(function () {
        var sel = ".page-content input[type=checkbox], .page-content input[type=radio], "
            + ".s_wrap input[type=checkbox], .s_wrap input[type=radio], "
            + "#main_wrap input[type=checkbox], #main_wrap input[type=radio], "
            + "#wrapper input[type=checkbox], #wrapper input[type=radio]";
        $(sel).each(function () {
            upgrade($(this));
        });
    });
})(jQuery);
