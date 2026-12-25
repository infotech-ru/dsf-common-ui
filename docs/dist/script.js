var DSFUI = (function (exports) {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: !1
    }), e;
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
        var n = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return n >= r.length ? {
              done: !0
            } : {
              done: !1,
              value: r[n++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o,
      a = !0,
      u = !1;
    return {
      s: function () {
        t = t.call(r);
      },
      n: function () {
        var r = t.next();
        return a = r.done, r;
      },
      e: function (r) {
        u = !0, o = r;
      },
      f: function () {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
        }
      }
    };
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  /**
   * FormsFree — модуль инициализации поведения форм.
   *
   * Отвечает за:
   * - активацию label/icon при фокусе, наличии значения или placeholder;
   * - обновление active-состояния label для select;
   *
   * Зависимости: jQuery, Bootstrap-select (`changed.bs.select`).
   */

  /** @type {boolean} Защита от повторной установки делегированных обработчиков. */

  var isListeningDocument$1 = false;

  /**
   * Инициализирует поведение полей формы.
   *
   * Если документ ещё не загружен, инициализация откладывается до события `load`.
   * Делегированные обработчики на `document` устанавливаются только один раз.
   * Затем начальное состояние применяется к полям внутри `context`.
   *
   * @param {Element|Document|JQuery|string} [context=document] Контекст поиска полей.
   * @returns {void}
   */

  function FormsFree(context) {
    if (document.readyState !== "complete") {
      window.addEventListener("load", function () {
        FormsFree();
      });
    }
    if (!isListeningDocument$1) {
      isListeningDocument$1 = true;
      $(document).on("focus blur change", inputSelector, function (e) {
        return updateInputLabel(e.target);
      }).on("blur change", inputSelector, function (e) {
        return validateInput(e.target);
      }).on("reset", "form", function (e) {
        var $form = $(e.target),
          $formInputs = $form.find(inputSelector);
        $formInputs.removeClass("valid").removeClass("invalid").each(function (index, input) {
          return updateInputLabel(input);
        });
        $form.find("select.initialized").each(function (index, select) {
          var $select = $(select),
            $visibleInput = $select.siblings("input.select-dropdown"),
            defaultValue = $select.children("[selected]").val();
          $select.val(defaultValue);
          $visibleInput.val(defaultValue);
        });
      }).on("focus", dateSelector, function (e) {
        e.target.type = "date";
      }).on("blur", dateSelector, function (e) {
        e.target.type = "text";
        $("label[for=\"".concat(e.target.id, "\"]")).removeClass("active");
      }).on("changed.bs.select", dropdownSelector, function (e) {
        updateDropdownLabel(e.target);
      });
    }
    $(inputSelector, context).each(function (index, input) {
      return updateInputLabel(input);
    });
    $(dateSelector, context).each(function (index, input) {
      return input.type = "text";
    });
    $(dropdownSelector, context).each(function (index, select) {
      return updateDropdownLabel(select);
    });
  }

  /**
   * Типы input, для которых обновляется active-состояние label.
   * @type {string[]}
   */

  var inputTypes = ["text", "password", "email", "url", "tel", "number", "search", "search-md"],
    inputSelector = inputTypes.map(function (selector) {
      return "input[type=".concat(selector, "]");
    }).concat(["textarea:not(.js-summernote)"]).join(","),
    dateSelector = 'input[type="date"]',
    dropdownSelector = "select.js-select-formFree, .js-allSelect-formFree select",
    labelSelector = "label, i";

  /**
   * Проверяет валидность input с учётом нативной валидации и атрибута `length`.
   *
   * @param {JQuery} $input jQuery-объект input/textarea.
   * @returns {boolean} `true`, если поле валидно и не превышен `length`.
   */

  function getIsValid($input) {
    var maxLength = Number($input.attr("length")) || 0;
    return $input.is(":valid") && (!maxLength || maxLength > $input.val().length);
  }

  /**
   * Обновляет active-состояние label/icon для input/textarea.
   *
   * Учитывает:
   * - наличие значения;
   * - фокус;
   * - наличие placeholder;
   * - специальные случаи `comboTreeInputBox` и `twitter-typeahead`;
   * - класс `control-label__active`.
   *
   * @param {HTMLElement} input Input/textarea или другой элемент поля.
   * @returns {void}
   */

  function updateInputLabel(input) {
    var $this = $(input);
    var $labelAndIcon;
    if (!$this.hasClass("comboTreeInputBox")) {
      $labelAndIcon = $this.siblings(labelSelector).length > 0 ? $this.siblings(labelSelector) : $this.parent(".js-formsFreeWrapper").siblings(labelSelector);
    } else {
      $labelAndIcon = $this.closest(".form-group").children(labelSelector);
    }
    var isActive = $this.val().length > 0 || $this.is(":focus") || $this.attr("placeholder") != null,
      $labelTwitterTypeahead = $this.parents(".twitter-typeahead").siblings(labelSelector);
    $labelAndIcon.toggleClass("active", isActive);
    $labelTwitterTypeahead.toggleClass("active", isActive);
    if ($labelAndIcon.hasClass("control-label__active")) {
      $labelAndIcon.addClass("active");
    }
    if ($labelTwitterTypeahead.hasClass("control-label__active")) {
      $labelTwitterTypeahead.addClass("active");
    }
    // $this.hasClass('comboTreeInputBox') ;
  }

  /**
   * Валидирует input с классом `validate`.
   *
   * Добавляет класс `valid`, если поле заполнено и валидно,
   * иначе добавляет класс `invalid`.
   *
   * @param {HTMLInputElement|HTMLTextAreaElement} input Проверяемый input/textarea.
   * @returns {void}
   */

  function validateInput(input) {
    var $this = $(input);
    if ($this.hasClass("validate")) {
      var hasValue = $this.val().length > 0,
        isValid = getIsValid($this);
      $this.toggleClass("valid", hasValue && isValid).toggleClass("invalid", !isValid);
    }
  }

  /**
   * Обновляет active-состояние label для select.
   *
   * Учитывает наличие выбранного значения и игнорирует служебную опцию
   * Bootstrap-select `bs-title-option`.
   *
   * @param {HTMLSelectElement} select Select-элемент.
   * @returns {void}
   */

  function updateDropdownLabel(select) {
    var $select = $(select),
      isActive = select.value.length > 0 || $select.find("option:selected:not(.bs-title-option)").length > 0 || select.value !== "",
      $labelAndIcon = $select.closest("div").siblings(labelSelector).length > 0 ? $select.closest("div").siblings(labelSelector) : $select.closest("div").parent(".js-formsFreeWrapper").siblings(labelSelector);
    $labelAndIcon.toggleClass("active", isActive);
    if ($labelAndIcon.hasClass("control-label__active")) {
      $labelAndIcon.addClass("active");
    }
  }

  function itemActionMenu() {
    $('.js-actionMenu').popover({
      container: 'body',
      html: true,
      trigger: 'focus',
      customClass: 'popoverActionMenu',
      sanitize: false
    });
  }
  function multilevelMenu() {
    $('.multilevelMenu .dropdown-toggle').on('click', function (e) {
      $(this);
      $(this).offsetParent(".dropdown-menu");
      $(this).parent("li").toggleClass('open');
      $('.multilevelMenu li.open').not($(this).parents("li")).removeClass("open");
      return false;
    });
  }
  function CopyToClipboard() {
    function fallbackCopyTextToClipboard(text) {
      var textArea = document.createElement("textarea");
      textArea.value = text;

      // Avoid scrolling to bottom
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        var successful = document.execCommand('copy');
        var msg = successful ? 'successful' : 'unsuccessful';
        console.log('Fallback: Copying text command was ' + msg);
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
      }
      document.body.removeChild(textArea);
    }
    var allCopyToClipboard = document.querySelectorAll(".js-copyToClipboard");
    var _loop = function _loop() {
      var itemCopyToClipboard = allCopyToClipboard[i];
      itemCopyToClipboard.addEventListener('click', function (e) {
        var clipText = itemCopyToClipboard.getAttribute('data-clipboard-text');
        if (!navigator.clipboard) {
          fallbackCopyTextToClipboard(clipText);
          return;
        }
        navigator.clipboard.writeText(clipText).then(function () {
          console.log('Async: Copying to clipboard was successful!');
          console.log(clipText);
        });
      });
    };
    for (var i = 0; i < allCopyToClipboard.length; i++) {
      _loop();
    }
  }
  function initTreeTable(options) {
    $("table.js-tree-table").treetable(_objectSpread2({
      expandable: true,
      indent: 34,
      cellTemplate: "<div class='collapseTrIcon_wrapper'></div>",
      expanderTemplate: "<span class='collapseTrIcon svg--icon svg--icon__24vb' data-toggle='tooltip'><svg width='14px' height='14px'><use xlink:href='/dsf-common-ui/dist/sprite.symbol.svg#bicolors-arrow_down__24vb'></use></svg></span>",
      indenterTemplate: "<a class='collapseTrIcon_link iconModification js-collapseTrIcon_link' href=\"#\"></a>"
    }, options));
  }
  function searchIcon() {
    var inputField = document.getElementById('input-field-search-icon');
    var parent = document.querySelector('.js-icon-container');
    // const customClassInput = document.getElementById('js-customClass'); 
    var childrens = parent.querySelectorAll('.js-icon-block');
    // const checkbox = document.getElementById('withOutMinvb');
    var itemsObject = {
      'bicolors-2wd': ['2wd', 'minvb'],
      'bicolors-2wd__24vb': ['2wd', '24vb'],
      'bicolors-ai-stars': ['звезда', 'звезды', 'stars', 'ai', 'ии', 'искусственный', 'minvb'],
      'bicolors-ai-stars__24vb': ['звезда', 'звезды', 'stars', 'ai', 'ии', 'искусственный', '24vb'],
      'bicolors-archive_in': ['archive', 'архив', 'in', 'minvb'],
      'bicolors-archive_in__24vb': ['archive', 'архив', 'in', '24vb'],
      'bicolors-archive_out': ['archive', 'архив', 'out', 'minvb'],
      'bicolors-archive_out__24vb': ['archive', 'архив', 'out', '24vb'],
      'bicolors-arrow-thin_down': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', 'minvb'],
      'bicolors-arrow-thin_down__24vb': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', '24vb'],
      'bicolors-arrow-thin_down-left': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', 'влево', 'лево', 'left', 'вбок', 'minvb'],
      'bicolors-arrow-thin_down-left__24vb': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', 'влево', 'лево', 'left', 'вбок', '24vb'],
      'bicolors-arrow-thin_down-right': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', 'вправо', 'право', 'right', 'вбок', 'minvb'],
      'bicolors-arrow-thin_down-right__24vb': ['arrow', 'стрелка', 'thin', 'down', 'вниз', 'низ', 'вправо', 'право', 'right', 'вбок', '24vb'],
      'bicolors-arrow-thin_left': ['arrow', 'стрелка', 'thin', 'left', 'лево', 'влево', 'minvb'],
      'bicolors-arrow-thin_left__24vb': ['arrow', 'стрелка', 'thin', 'left', 'лево', 'влево', '24vb'],
      'bicolors-arrow-thin_right': ['arrow', 'стрелка', 'thin', 'right', 'право', 'вправо', 'minvb'],
      'bicolors-arrow-thin_right__24vb': ['arrow', 'стрелка', 'thin', 'right', 'право', 'вправо', '24vb'],
      'bicolors-arrow-thin_up': ['arrow', 'стрелка', 'thin', 'up', 'верх', 'вверх', 'minvb'],
      'bicolors-arrow-thin_up__24vb': ['arrow', 'стрелка', 'thin', 'up', 'верх', 'вверх', '24vb'],
      'bicolors-arrow-thin_up-left': ['arrow', 'стрелка', 'thin', 'up', 'лево', 'влево', 'вверх', 'верх', 'left', 'вбок', 'minvb'],
      'bicolors-arrow-thin_up-left__24vb': ['arrow', 'стрелка', 'thin', 'up', 'лево', 'влево', 'вверх', 'верх', 'left', 'вбок', '24vb'],
      'bicolors-arrow-thin_up-right': ['arrow', 'стрелка', 'thin', 'up', 'верх', 'вверх', 'вправо', 'право', 'right', 'вбок', 'minvb'],
      'bicolors-arrow-thin_up-right__24vb': ['arrow', 'стрелка', 'thin', 'up', 'верх', 'вверх', 'вправо', 'право', 'right', 'вбок', '24vb'],
      'bicolors-arrow_check': ['arrow', 'стрелка', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-arrow_check__24vb': ['arrow', 'стрелка', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-arrow_down': ['arrow', 'стрелка', 'down', 'вниз', 'minvb'],
      'bicolors-arrow_down__24vb': ['arrow', 'стрелка', 'down', 'вниз', '24vb'],
      'bicolors-arrow_drag': ['arrow', 'стрелка', 'перетащить', 'drag', 'minvb'],
      'bicolors-arrow_drag__24vb': ['arrow', 'стрелка', 'перетащить', 'drag', '24vb'],
      'bicolors-arrow_expand': ['arrow', 'стрелка', 'развернуть', 'показать', 'expand', 'minvb'],
      'bicolors-arrow_expand__24vb': ['arrow', 'стрелка', 'развернуть', 'показать', 'expand', '24vb'],
      'bicolors-arrow_left': ['arrow', 'стрелка', 'left', 'лево', 'влево', 'вернуться', 'minvb'],
      'bicolors-arrow_left__24vb': ['arrow', 'стрелка', 'left', 'лево', 'влево', 'вернуться', '24vb'],
      'bicolors-arrow_left_double': ['arrow', 'стрелка', 'left', 'лево', 'влево', 'double', 'minvb'],
      'bicolors-arrow_left_double__24vb': ['arrow', 'стрелка', 'left', 'лево', 'влево', 'double', '24vb'],
      'bicolors-arrow_right': ['arrow', 'стрелка', 'right', 'право', 'вправо', 'minvb'],
      'bicolors-arrow_right__24vb': ['arrow', 'стрелка', 'right', 'право', 'вправо', '24vb'],
      'bicolors-arrow_right_double': ['arrow', 'стрелка', 'right', 'право', 'вправо', 'double', 'minvb'],
      'bicolors-arrow_right_double__24vb': ['arrow', 'стрелка', 'right', 'право', 'вправо', 'double', '24vb'],
      'bicolors-arrow_right_down': ['arrow', 'стрелка', 'right', 'право', 'вправо', 'down', 'вниз', 'minvb'],
      'bicolors-arrow_right_down__24vb': ['arrow', 'стрелка', 'right', 'право', 'вправо', 'down', 'вниз', '24vb'],
      'bicolors-arrow_rotate_left': ['arrow', 'стрелка', 'rotate', 'left', 'лево', 'влево', 'minvb'],
      'bicolors-arrow_rotate_left__24vb': ['arrow', 'стрелка', 'rotate', 'left', 'лево', 'влево', '24vb'],
      'bicolors-arrow_rotate_right': ['arrow', 'стрелка', 'rotate', 'right', 'право', 'вправо', 'minvb'],
      'bicolors-arrow_rotate_right__24vb': ['arrow', 'стрелка', 'rotate', 'right', 'право', 'вправо', '24vb'],
      'bicolors-arrow_up': ['arrow', 'стрелка', 'up', 'верх', 'вверх', 'minvb'],
      'bicolors-arrow_up__24vb': ['arrow', 'стрелка', 'up', 'верх', 'вверх', '24vb'],
      'bicolors-arrows_compare': ['arrows', 'стрелки', 'сравнить', 'compare', 'minvb'],
      'bicolors-arrows_compare__24vb': ['arrows', 'стрелки', 'сравнить', 'compare', '24vb'],
      'bicolors-arrows_redo': ['arrows', 'повтор', 'redo', 'minvb'],
      'bicolors-arrows_redo__24vb': ['arrows', 'повтор', 'redo', '24vb'],
      'bicolors-arrows_reload': ['arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', 'minvb'],
      'bicolors-arrows_reload__24vb': ['arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', '24vb'],
      'bicolors-arrows_reload_plus': ['arrows', 'plus', 'плюс', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', 'minvb'],
      'bicolors-arrows_reload_plus__24vb': ['arrows', 'plus', 'плюс', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', '24vb'],
      'bicolors-arrows_undo': ['arrows', 'отмена', 'отменить', 'undo', 'minvb'],
      'bicolors-arrows_undo__24vb': ['arrows', 'отмена', 'отменить', 'undo', '24vb'],
      'bicolors-attention': ['внимание', 'треугольник', 'информация', 'восклицательный', 'знак', 'attention', 'warning', 'minvb'],
      'bicolors-attention__24vb': ['внимание', 'треугольник', 'информация', 'восклицательный', 'знак', 'attention', 'warning', '24vb'],
      'bicolors-attention_reload': ['внимание', 'треугольник', 'информация', 'восклицательный', 'знак', 'attention', 'warning', 'arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', 'minvb'],
      'bicolors-attention_reload__24vb': ['внимание', 'треугольник', 'информация', 'восклицательный', 'знак', 'attention', 'warning', 'arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', '24vb'],
      'bicolors-boards': ['доски', 'boards', 'minvb'],
      'bicolors-boards__24vb': ['доски', 'boards', '24vb'],
      'bicolors-boards_vert': ['доска', 'board', 'minvb'],
      'bicolors-boards_vert__24vb': ['доска', 'board', '24vb'],
      'bicolors-boards_grid': ['доски', 'boards', 'сетка', 'grid', 'minvb'],
      'bicolors-boards_grid__24vb': ['доски', 'boards', 'сетка', 'grid', '24vb'],
      'bicolors-boards_tile': ['доски', 'boards', 'плитка', 'tile', 'minvb'],
      'bicolors-boards_tile__24vb': ['доски', 'boards', 'плитка', 'tile', '24vb'],
      'bicolors-bold': ['жирный', 'bold', 'minvb'],
      'bicolors-bold__24vb': ['жирный', 'bold', '24vb'],
      'bicolors-book': ['книга', 'book', 'журнал', 'magazine', 'minvb'],
      'bicolors-book__24vb': ['книга', 'book', 'журнал', 'magazine', '24vb'],
      'bicolors-book_car': ['книга', 'book', 'журнал', 'паспорт', 'passport', 'car', 'avto', 'автомобиль', 'magazine', 'minvb'],
      'bicolors-book_car__24vb': ['книга', 'book', 'журнал', 'паспорт', 'passport', 'car', 'avto', 'автомобиль', 'magazine', '24vb'],
      'bicolors-book_lamp': ['книга', 'book', 'журнал', 'magazine', 'лампа', 'lamp', 'minvb'],
      'bicolors-book_lamp__24vb': ['книга', 'book', 'журнал', 'magazine', 'лампа', 'lamp', '24vb'],
      'bicolors-calculator': ['калькулятор', 'calculator', 'minvb'],
      'bicolors-calculator__24vb': ['калькулятор', 'calculator', '24vb'],
      'bicolors-calendar': ['календарь', 'дата', 'calendar', 'minvb'],
      'bicolors-calendar__24vb': ['календарь', 'дата', 'calendar', '24vb'],
      'bicolors-calendar_date': ['календарь', 'calendar', 'дата', 'date', 'minvb'],
      'bicolors-calendar_date__24vb': ['календарь', 'calendar', 'дата', 'date', '24vb'],
      'bicolors-calendar_task': ['календарь', 'дата', 'calendar', 'задание', 'задача', 'task', 'minvb'],
      'bicolors-calendar_task__24vb': ['календарь', 'дата', 'calendar', 'задание', 'задача', 'task', '24vb'],
      'bicolors-call': ['звонок', 'call', 'phone', 'телефон', 'minvb'],
      'bicolors-call__24vb': ['звонок', 'call', 'phone', 'телефон', '24vb'],
      'bicolors-call_back': ['звонок', 'call', 'phone', 'телефон', 'назад', 'обратно', 'back', 'minvb'],
      'bicolors-call_back__24vb': ['звонок', 'call', 'phone', 'телефон', 'назад', 'обратно', 'back', '24vb'],
      'bicolors-call_cold': ['звонок', 'call', 'phone', 'телефон', 'холодный', 'cold', 'minvb'],
      'bicolors-call_cold__24vb': ['звонок', 'call', 'phone', 'телефон', 'холодный', 'cold', '24vb'],
      'bicolors-call_import': ['звонок', 'call', 'phone', 'телефон', 'импорт', 'import', 'minvb'],
      'bicolors-call_import__24vb': ['звонок', 'call', 'phone', 'телефон', 'импорт', 'import', '24vb'],
      'bicolors-callcenter': ['колцентр', 'callcenter', 'наушник', 'звук', 'звонок', 'call', 'minvb'],
      'bicolors-callcenter__24vb': ['колцентр', 'callcenter', 'наушник', 'звук', 'звонок', 'call', '24vb'],
      'bicolors-car': ['авто', 'машина', 'vehicle', 'car', 'minvb'],
      'bicolors-car__24vb': ['авто', 'машина', 'vehicle', 'car', '24vb'],
      'bicolors-car-cargo': ['авто', 'машина', 'vehicle', 'car', 'cargo', 'доставка', 'перевозчик', 'minvb'],
      'bicolors-car-cargo__24vb': ['авто', 'машина', 'vehicle', 'car', 'cargo', 'доставка', 'перевозчик', '24vb'],
      'bicolors-car_base': ['авто', 'машина', 'vehicle', 'car', 'base', 'minvb'],
      'bicolors-car_base__24vb': ['авто', 'машина', 'vehicle', 'car', 'base', '24vb'],
      'bicolors-car_buy': ['авто', 'машина', 'vehicle', 'car', 'купить', 'buy', 'minvb'],
      'bicolors-car_buy__24vb': ['авто', 'машина', 'vehicle', 'car', 'купить', 'buy', '24vb'],
      'bicolors-car_check': ['авто', 'машина', 'vehicle', 'car', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-car_check__24vb': ['авто', 'машина', 'vehicle', 'car', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-car_enter': ['авто', 'машина', 'vehicle', 'car', 'вход', 'логин', 'login', 'enter', 'minvb'],
      'bicolors-car_enter__24vb': ['авто', 'машина', 'vehicle', 'car', 'вход', 'логин', 'login', 'enter', '24vb'],
      'bicolors-car_globe': ['авто', 'машина', 'vehicle', 'car', 'шар', 'глобус', 'земля', 'globe', 'minvb'],
      'bicolors-car_globe__24vb': ['авто', 'машина', 'vehicle', 'car', 'шар', 'глобус', 'земля', 'globe', '24vb'],
      'bicolors-car_pay': ['авто', 'машина', 'vehicle', 'car', 'платить', 'оплата', 'pay', 'minvb'],
      'bicolors-car_pay__24vb': ['авто', 'машина', 'vehicle', 'car', 'платить', 'оплата', 'pay', '24vb'],
      'bicolors-car_plus': ['авто', 'машина', 'vehicle', 'car', 'plus', 'плюс', 'minvb'],
      'bicolors-car_plus__24vb': ['авто', 'машина', 'vehicle', 'car', 'plus', 'плюс', '24vb'],
      'bicolors-car_service': ['авто', 'машина', 'vehicle', 'car', 'сервис', 'услуга', 'service', 'minvb'],
      'bicolors-car_service__24vb': ['авто', 'машина', 'vehicle', 'car', 'сервис', 'услуга', 'service', '24vb'],
      'bicolors-car_square_check': ['авто', 'машина', 'vehicle', 'car', 'квадрат', 'square', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-car_square_check__24vb': ['авто', 'машина', 'vehicle', 'car', 'квадрат', 'square', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-car_stop': ['авто', 'машина', 'vehicle', 'car', 'остановить', 'прекратить', 'стоп', 'stop', 'minvb'],
      'bicolors-car_stop__24vb': ['авто', 'машина', 'vehicle', 'car', 'остановить', 'прекратить', 'стоп', 'stop', '24vb'],
      'bicolors-car_subscribe': ['авто', 'машина', 'vehicle', 'car', 'подписка', 'subscribe', 'minvb'],
      'bicolors-car_subscribe__24vb': ['авто', 'машина', 'vehicle', 'car', 'подписка', 'subscribe', '24vb'],
      'bicolors-car_track_base': ['авто', 'машина', 'vehicle', 'car', 'base', 'track', 'грузовая', 'minvb'],
      'bicolors-car_track_base__24vb': ['авто', 'машина', 'vehicle', 'car', 'base', 'track', 'грузовая', '24vb'],
      'bicolors-car_update': ['авто', 'машина', 'vehicle', 'car', 'обновить', 'update', 'minvb'],
      'bicolors-car_update__24vb': ['авто', 'машина', 'vehicle', 'car', 'обновить', 'update', '24vb'],
      'bicolors-card': ['карта', 'card', 'minvb'],
      'bicolors-card__24vb': ['карта', 'card', '24vb'],
      'bicolors-cars_reload': ['авто', 'автомобили', 'cars', 'перезагрузка', 'перезагрузить', 'reload', 'minvb'],
      'bicolors-cars_reload__24vb': ['авто', 'автомобили', 'cars', 'перезагрузка', 'перезагрузить', 'reload', '24vb'],
      'bicolors-cars_warehouse': ['авто', 'автомобили', 'cars', 'склад', 'warehouse', 'minvb'],
      'bicolors-cars_warehouse__24vb': ['авто', 'автомобили', 'cars', 'склад', 'warehouse', '24vb'],
      'bicolors-cart': ['корзина', 'покупка', 'cart', 'minvb'],
      'bicolors-cart__24vb': ['корзина', 'покупка', 'cart', '24vb'],
      'bicolors-cart_check': ['корзина', 'покупка', 'cart', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-cart_check__24vb': ['корзина', 'покупка', 'cart', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-cart_cogwheel': ['корзина', 'покупка', 'cart', 'шестеренка', 'шестерёнка', 'cogwheel', 'minvb'],
      'bicolors-cart_cogwheel__24vb': ['корзина', 'покупка', 'cart', 'шестеренка', 'шестерёнка', 'cogwheel', '24vb'],
      'bicolors-chart_bar': ['график', 'диаграмма', 'схема', 'chart', 'bar', 'minvb'],
      'bicolors-chart_bar__24vb': ['график', 'диаграмма', 'схема', 'chart', 'bar', '24vb'],
      'bicolors-chart_column': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', 'minvb'],
      'bicolors-chart_column__24vb': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', '24vb'],
      'bicolors-chart_column_decrease': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', 'decrease', 'уменьшение', 'minvb'],
      'bicolors-chart_column_decrease__24vb': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', 'decrease', 'уменьшение', '24vb'],
      'bicolors-chart_column_increase': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', 'increase', 'увеличение', 'minvb'],
      'bicolors-chart_column_increase__24vb': ['график', 'диаграмма', 'схема', 'chart', 'колонка', 'столбец', 'column', 'increase', 'увеличение', '24vb'],
      'bicolors-chart_graph': ['график', 'диаграмма', 'схема', 'chart', 'graph', 'minvb'],
      'bicolors-chart_graph__24vb': ['график', 'диаграмма', 'схема', 'chart', 'graph', '24vb'],
      'bicolors-chart_pie': ['график', 'диаграмма', 'схема', 'chart', 'пирог', 'pie', 'minvb'],
      'bicolors-chart_pie__24vb': ['график', 'диаграмма', 'схема', 'chart', 'пирог', 'pie', '24vb'],
      'bicolors-checklist': ['список', 'перечень', 'чеклист', 'лист', 'checklist', 'minvb'],
      'bicolors-checklist__24vb': ['список', 'перечень', 'чеклист', 'лист', 'checklist', '24vb'],
      'bicolors-checklist_add': ['список', 'перечень', 'чеклист', 'лист', 'checklist', 'добавить', 'add', 'minvb'],
      'bicolors-checklist_add__24vb': ['список', 'перечень', 'чеклист', 'лист', 'checklist', 'добавить', 'add', '24vb'],
      'bicolors-checklist_crown': ['список', 'перечень', 'чеклист', 'лист', 'checklist', 'корона', 'crown', 'minvb'],
      'bicolors-checklist_crown__24vb': ['список', 'перечень', 'чеклист', 'лист', 'checklist', 'корона', 'crown', '24vb'],
      'bicolors-checklists': ['списки', 'перечень', 'чеклисты', 'листы', 'checklists', 'minvb'],
      'bicolors-checklists__24vb': ['списки', 'перечень', 'чеклисты', 'листы', 'checklists', '24vb'],
      'bicolors-circle': ['круг', 'circle', 'minvb'],
      'bicolors-circle__24vb': ['круг', 'circle', '24vb'],
      'bicolors-circle_banned': ['круг', 'circle', 'запрещено', 'очистить', 'clear', 'бан', 'banned', 'minvb'],
      'bicolors-circle_banned__24vb': ['круг', 'circle', 'запрещено', 'очистить', 'clear', 'бан', 'banned', '24vb'],
      'bicolors-circle_check': ['круг', 'circle', 'проверка', 'ok', 'check', 'принято', 'пройдено', 'завершено', 'сохранить', 'minvb'],
      'bicolors-circle_check__24vb': ['круг', 'circle', 'проверка', 'ok', 'check', 'принято', 'пройдено', 'завершено', 'сохранить', '24vb'],
      'bicolors-circle_ignore': ['круг', 'circle', 'игнорировать', 'ignore', 'minvb', 'отмена'],
      'bicolors-circle_ignore__24vb': ['круг', 'circle', 'игнорировать', 'ignore', 'отмена', '24vb'],
      'bicolors-circle_information': ['круг', 'circle', 'информация', 'внимание', 'information', 'minvb'],
      'bicolors-circle_information__24vb': ['круг', 'circle', 'информация', 'внимание', 'information', '24vb'],
      'bicolors-circle_stop': ['круг', 'circle', 'остановить', 'прекратить', 'стоп', 'stop', 'minvb'],
      'bicolors-circle_stop__24vb': ['круг', 'circle', 'остановить', 'прекратить', 'стоп', 'stop', '24vb'],
      'bicolors-check': ['check', 'ok', 'принято', 'пройдено', 'завершено', 'minvb'],
      'bicolors-check__24vb': ['check', 'ok', 'принято', 'пройдено', 'завершено', '24vb'],
      'bicolors-clear': ['удалить', 'очистить', 'очистить', 'clear', 'кисть', 'delete', 'minvb'],
      'bicolors-clear__24vb': ['удалить', 'очистить', 'очистить', 'clear', 'кисть', 'delete', '24vb'],
      'bicolors-click_map': ['карта', 'click', 'map', 'клик', 'minvb'],
      'bicolors-click_map__24vb': ['карта', 'click', 'map', 'клик', '24vb'],
      'bicolors-clipboard_doc': ['clipboard', 'вставить', 'doc', 'документ', 'планшет', 'minvb'],
      'bicolors-clipboard_doc__24vb': ['clipboard', 'вставить', 'doc', 'документ', 'планшет', '24vb'],
      'bicolors-close': ['закрыть', 'close', 'minvb'],
      'bicolors-close__24vb': ['закрыть', 'close', '24vb'],
      'bicolors-code': ['код', 'code', 'minvb'],
      'bicolors-code__24vb': ['код', 'code', '24vb'],
      'bicolors-coffee': ['кофе', 'coffee', 'minvb'],
      'bicolors-coffee__24vb': ['кофе', 'coffee', '24vb'],
      'bicolors-coffee_call': ['кофе', 'coffee', 'звонок', 'call', 'minvb'],
      'bicolors-coffee_call__24vb': ['кофе', 'coffee', 'звонок', 'call', '24vb'],
      'bicolors-coffee_internet': ['кофе', 'coffee', 'интернет', 'internet', 'minvb'],
      'bicolors-coffee_internet__24vb': ['кофе', 'coffee', 'интернет', 'internet', '24vb'],
      'bicolors-cogwheel': ['шестеренка', 'шестерёнка', 'cogwheel', 'minvb'],
      'bicolors-cogwheel__24vb': ['шестеренка', 'шестерёнка', 'cogwheel', '24vb'],
      'bicolors-cogwheel_reload': ['шестеренка', 'шестерёнка', 'cogwheel', 'перезагрузка', 'перезагрузить', 'reload', 'minvb'],
      'bicolors-cogwheel_reload__24vb': ['шестеренка', 'шестерёнка', 'cogwheel', 'перезагрузка', 'перезагрузить', 'reload', '24vb'],
      'bicolors-cogwheel_search': ['шестеренка', 'шестерёнка', 'cogwheel', 'поиск', 'search', 'minvb'],
      'bicolors-cogwheel_search__24vb': ['шестеренка', 'шестерёнка', 'cogwheel', 'поиск', 'search', '24vb'],
      'bicolors-colors': ['цвет', 'цвета', 'colors', 'minvb'],
      'bicolors-colors__24vb': ['цвет', 'цвета', 'colors', '24vb'],
      'bicolors-cube_arrow': ['куб', 'cube', 'arrow', 'стрелка', 'minvb'],
      'bicolors-cube_arrow__24vb': ['куб', 'cube', 'arrow', 'стрелка', '24vb'],
      'bicolors-comment': ['комментарий', 'чат', 'comment', 'minvb'],
      'bicolors-comment__24vb': ['комментарий', 'чат', 'comment', '24vb'],
      'bicolors-control': ['управление', 'control', 'minvb'],
      'bicolors-control__24vb': ['управление', 'control', '24vb'],
      'bicolors-conversion': ['конверсия', 'conversion', 'user', 'пользователь', 'магнит', 'minvb'],
      'bicolors-conversion__24vb': ['конверсия', 'conversion', 'user', 'пользователь', 'магнит', '24vb'],
      'bicolors-copy': ['копия', 'копировать', 'copy', 'minvb'],
      'bicolors-copy__24vb': ['копия', 'копировать', 'copy', '24vb'],
      'bicolors-crm': ['crm', 'minvb'],
      'bicolors-crm__24vb': ['crm', '24vb'],
      'bicolors-crown': ['корона', 'crown', 'minvb'],
      'bicolors-crown__24vb': ['корона', 'crown', '24vb'],
      'bicolors-database': ['база', 'бд', 'database', 'minvb'],
      'bicolors-database__24vb': ['база', 'бд', 'database', '24vb'],
      'bicolors-deduplicate': ['клон', 'deduplicate', 'minvb'],
      'bicolors-deduplicate__24vb': ['клон', 'deduplicate', '24vb'],
      'bicolors-delete': ['удалить', 'очистить', 'delete', 'minvb'],
      'bicolors-delete__24vb': ['удалить', 'очистить', 'delete', '24vb'],
      'bicolors-discounts': ['скидки', 'скидка', 'sale', 'discounts', 'minvb'],
      'bicolors-discounts__24vb': ['скидки', 'скидка', 'sale', 'discounts', '24vb'],
      'bicolors-doc': ['doc', 'документ', 'minvb'],
      'bicolors-doc__24vb': ['doc', 'документ', '24vb'],
      'bicolors-doc_add': ['doc', 'документ', 'добавить', 'add', 'minvb'],
      'bicolors-doc_add__24vb': ['doc', 'документ', 'добавить', 'add', '24vb'],
      'bicolors-doc_bill': ['doc', 'документ', 'счёт', 'счет', 'bill', 'minvb'],
      'bicolors-doc_bill__24vb': ['doc', 'документ', 'счёт', 'счет', 'bill', '24vb'],
      'bicolors-doc_certificate': ['doc', 'документ', 'сертификат', 'справка', 'certificate', 'minvb'],
      'bicolors-doc_certificate__24vb': ['doc', 'документ', 'сертификат', 'справка', 'certificate', '24vb'],
      'bicolors-doc_chart_pie': ['doc', 'документ', 'график', 'диаграмма', 'схема', 'chart', 'пирог', 'pie', 'minvb'],
      'bicolors-doc_chart_pie__24vb': ['doc', 'документ', 'график', 'диаграмма', 'схема', 'chart', 'пирог', 'pie', '24vb'],
      'bicolors-doc_clear': ['doc', 'документ', 'удалить', 'очистить', 'очистить', 'clear', 'minvb'],
      'bicolors-doc_clear__24vb': ['doc', 'документ', 'удалить', 'очистить', 'очистить', 'clear', '24vb'],
      'bicolors-doc_cogwheel': ['doc', 'документ', 'шестеренка', 'шестерёнка', 'cogwheel', 'minvb'],
      'bicolors-doc_cogwheel__24vb': ['doc', 'документ', 'шестеренка', 'шестерёнка', 'cogwheel', '24vb'],
      'bicolors-doc_excel': ['doc', 'документ', 'эксель', 'excel', 'xls', 'minvb'],
      'bicolors-doc_excel__24vb': ['doc', 'документ', 'эксель', 'excel', 'xls', '24vb'],
      'bicolors-doc_invoice': ['doc', 'документ', 'счет-фактура', 'счет', 'счёт', 'invoice', 'minvb'],
      'bicolors-doc_invoice__24vb': ['doc', 'документ', 'счет-фактура', 'счет', 'счёт', 'invoice', '24vb'],
      'bicolors-doc_info': ['doc', 'документ', 'info', 'информация', 'minvb'],
      'bicolors-doc_info__24vb': ['doc', 'документ', 'info', 'информация', '24vb'],
      'bicolors-doc_pdf': ['doc', 'документ', 'пдф', 'pdf', 'minvb'],
      'bicolors-doc_pdf__24vb': ['doc', 'документ', 'пдф', 'pdf', '24vb'],
      'bicolors-doc_service': ['doc', 'документ', 'сервис', 'услуга', 'service', 'minvb'],
      'bicolors-doc_service__24vb': ['doc', 'документ', 'сервис', 'услуга', 'service', '24vb'],
      'bicolors-doc_shield': ['doc', 'документ', 'щит', 'защита', 'безопасность', 'shield', 'minvb'],
      'bicolors-doc_shield__24vb': ['doc', 'документ', 'щит', 'защита', 'безопасность', 'shield', '24vb'],
      'bicolors-doc_xml': ['doc', 'документ', 'xml', 'minvb'],
      'bicolors-doc_xml__24vb': ['doc', 'документ', 'xml', '24vb'],
      'bicolors-docs_evacuate': ['документы', 'docs', 'эвакуировать', 'evacuate', 'minvb'],
      'bicolors-docs_evacuate__24vb': ['документы', 'docs', 'эвакуировать', 'evacuate', '24vb'],
      'bicolors-docs_reports': ['документы', 'docs', 'reports', 'minvb'],
      'bicolors-docs_reports__24vb': ['документы', 'docs', 'reports', '24vb'],
      'bicolors-door_enter': ['дверь', 'door', 'вход', 'логин', 'login', 'enter', 'minvb'],
      'bicolors-door_enter__24vb': ['дверь', 'door', 'вход', 'логин', 'login', 'enter', '24vb'],
      'bicolors-door_exit': ['дверь', 'door', 'выход', 'exit', 'minvb'],
      'bicolors-door_exit__24vb': ['дверь', 'door', 'выход', 'exit', '24vb'],
      'bicolors-edit': ['редактировать', 'править', 'edit', 'minvb'],
      'bicolors-edit__24vb': ['редактировать', 'править', 'edit', '24vb'],
      'bicolors-email': ['мыло', 'почта', 'e-mail', 'email', 'minvb'],
      'bicolors-email__24vb': ['мыло', 'почта', 'e-mail', 'email', '24vb'],
      'bicolors-email_ok': ['мыло', 'почта', 'e-mail', 'email', 'ok', 'minvb'],
      'bicolors-email_ok__24vb': ['мыло', 'почта', 'e-mail', 'email', 'ok', '24vb'],
      'bicolors-email_plus__24vb': ['мыло', 'почта', 'e-mail', 'email', 'plus', 'плюс', '24vb'],
      'bicolors-email_plus': ['мыло', 'почта', 'e-mail', 'email', 'plus', 'плюс', 'minvb'],
      'bicolors-email_progress': ['мыло', 'почта', 'e-mail', 'email', 'продвижение', 'прогресс', 'progress', 'minvb'],
      'bicolors-email_progress__24vb': ['мыло', 'почта', 'e-mail', 'email', 'продвижение', 'прогресс', 'progress', '24vb'],
      'bicolors-email_stop': ['мыло', 'почта', 'e-mail', 'email', 'остановить', 'прекратить', 'стоп', 'stop', 'minvb'],
      'bicolors-email_stop__24vb': ['мыло', 'почта', 'e-mail', 'email', 'остановить', 'прекратить', 'стоп', 'stop', '24vb'],
      'bicolors-emails': ['почта', 'письма', 'emails', 'minvb'],
      'bicolors-emails__24vb': ['почта', 'письма', 'emails', '24vb'],
      'bicolors-engine': ['мотор', 'двигатель', 'engine', 'minvb'],
      'bicolors-engine__24vb': ['мотор', 'двигатель', 'engine', '24vb'],
      'bicolors-erase': ['erase', 'стёрка', 'стерка', 'стерать', 'wipe', 'delete', 'minvb'],
      'bicolors-erase__24vb': ['erase', 'стёрка', 'стерка', 'стерать', 'wipe', 'delete', '24vb'],
      'bicolors_exclamation': ['exclamation', 'sign', 'восклицательный', 'знак', 'minvb'],
      'bicolors_exclamation__24vb': ['exclamation', 'sign', 'восклицательный', 'знак', '24vb'],
      'bicolors_exclamation_stars': ['exclamation', 'sign', 'восклицательный', 'знак', 'stars', 'звезды', 'ai', 'ии', 'minvb'],
      'bicolors_exclamation_stars__24vb': ['exclamation', 'sign', 'восклицательный', 'знак', 'stars', 'звезды', 'ai', 'ии', '24vb'],
      'bicolors-export': ['экспорт', 'выгрузить', 'export', 'скачать', 'minvb'],
      'bicolors-export__24vb': ['экспорт', 'выгрузить', 'export', 'скачать', '24vb'],
      'bicolors-eye': ['глаз', 'око', 'eye', 'minvb'],
      'bicolors-eye__24vb': ['глаз', 'око', 'eye', '24vb'],
      'bicolors-eye_close': ['глаз', 'око', 'eye', 'закрыть', 'close', 'minvb'],
      'bicolors-eye_close__24vb': ['глаз', 'око', 'eye', 'закрыть', 'close', '24vb'],
      'bicolors-favorite': ['любимый', 'favorite', 'закладка', 'избранное', 'minvb'],
      'bicolors-favorite__24vb': ['любимый', 'favorite', 'закладка', 'избранное', '24vb'],
      'bicolors-favorite_check': ['любимый', 'favorite', 'закладка', 'избранное', 'minvb'],
      'bicolors-favorite_check__24vb': ['любимый', 'favorite', 'закладка', 'избранное', '24vb'],
      'bicolors-favorite_plus': ['любимый', 'favorite', 'закладка', 'избранное', 'minvb'],
      'bicolors-favorite_plus__24vb': ['любимый', 'favorite', 'закладка', 'избранное', '24vb'],
      'bicolors-favorite_full': ['любимый', 'favorite', 'полный', 'заполненый', 'закладка', 'избранное', 'full', 'minvb'],
      'bicolors-favorite_full__24vb': ['любимый', 'favorite', 'полный', 'заполненый', 'закладка', 'избранное', 'full', '24vb'],
      'bicolors-filter': ['фильтр', 'filter', 'minvb'],
      'bicolors-filter__24vb': ['фильтр', 'filter', '24vb'],
      'bicolors-filter_plus': ['фильтр', 'filter', 'плюс', 'plus', 'minvb'],
      'bicolors-filter_plus__24vb': ['фильтр', 'filter', 'плюс', 'plus', '24vb'],
      'bicolors-filter_check': ['фильтр', 'filter', 'check', 'ok', 'добавлен', 'minvb'],
      'bicolors-filter_check__24vb': ['фильтр', 'filter', 'check', 'ok', 'добавлен', '24vb'],
      'bicolors-folder': ['папка', 'folder', 'minvb'],
      'bicolors-folder__24vb': ['папка', 'folder', '24vb'],
      'bicolors-folder_arrow-in': ['папка', 'folder', 'arrow', 'стрелка', 'minvb'],
      'bicolors-folder_arrow-in__24vb': ['папка', 'folder', 'arrow', 'стрелка', '24vb'],
      'bicolors-folder_plus': ['папка', 'folder', 'plus', 'плюс', 'minvb'],
      'bicolors-folder_plus__24vb': ['папка', 'folder', 'plus', 'плюс', '24vb'],
      'bicolors-gearbox': ['коробка', 'передача', 'gearbox', 'переключение', 'minvb'],
      'bicolors-gearbox__24vb': ['коробка', 'передача', 'gearbox', 'переключение', '24vb'],
      'bicolors-gift': ['подарок', 'gift', 'minvb'],
      'bicolors-gift__24vb': ['подарок', 'gift', '24vb'],
      'bicolors-globe': ['шар', 'глобус', 'земля', 'globe', 'minvb'],
      'bicolors-globe__24vb': ['шар', 'глобус', 'земля', 'globe', '24vb'],
      'bicolors-globe_arrow_right': ['шар', 'глобус', 'земля', 'globe', 'arrow', 'стрелка', 'right', 'право', 'вправо', 'minvb'],
      'bicolors-globe_arrow_right__24vb': ['шар', 'глобус', 'земля', 'globe', 'arrow', 'стрелка', 'right', 'право', 'вправо', '24vb'],
      'bicolors-gps': ['gps', 'minvb'],
      'bicolors-gps__24vb': ['gps', '24vb'],
      'bicolors-guarantee_tracker': ['гарантия', 'guarantee', 'трекер', 'tracker', 'minvb'],
      'bicolors-guarantee_tracker__24vb': ['гарантия', 'guarantee', 'трекер', 'tracker', '24vb'],
      'bicolors-hand_car': ['рука', 'hand', 'авто', 'машина', 'vehicle', 'car', 'minvb'],
      'bicolors-hand_car__24vb': ['рука', 'hand', 'авто', 'машина', 'vehicle', 'car', '24vb'],
      'bicolors-hand_key': ['рука', 'hand', 'ключ', 'key', 'minvb'],
      'bicolors-hand_key__24vb': ['рука', 'hand', 'ключ', 'key', '24vb'],
      'bicolors-hand_shield': ['рука', 'hand', 'щит', 'защита', 'безопасность', 'shield', 'minvb'],
      'bicolors-hand_shield__24vb': ['рука', 'hand', 'щит', 'защита', 'безопасность', 'shield', '24vb'],
      'bicolors-hand_user': ['рука', 'hand', 'пользователь', 'user', 'minvb'],
      'bicolors-hand_user__24vb': ['рука', 'hand', 'пользователь', 'user', '24vb'],
      'bicolors-height_collapse': ['высота', 'height', 'сверунть', 'скрыть', 'collapse', 'minvb'],
      'bicolors-height_collapse__24vb': ['высота', 'height', 'сверунть', 'скрыть', 'collapse', '24vb'],
      'bicolors-height_expand': ['высота', 'height', 'развернуть', 'показать', 'expand', 'minvb'],
      'bicolors-height_expand__24vb': ['высота', 'height', 'развернуть', 'показать', 'expand', '24vb'],
      'bicolors-home': ['дом', 'home', 'minvb'],
      'bicolors-home__24vb': ['дом', 'home', '24vb'],
      'bicolors-house': ['дом', 'home', 'house', 'minvb'],
      'bicolors-house__24vb': ['дом', 'home', 'house', '24vb'],
      'bicolors-image': ['картинка', 'изображение', 'image', 'picture', 'minvb'],
      'bicolors-image__24vb': ['картинка', 'изображение', 'image', 'picture', '24vb'],
      'bicolors-image_new': ['картинка', 'изображение', 'image', 'picture', 'new', 'новый', 'minvb'],
      'bicolors-image_new__24vb': ['картинка', 'изображение', 'image', 'picture', 'new', 'новый', '24vb'],
      'bicolors-image_car': ['картинка', 'изображение', 'image', 'picture', 'car', 'автомобиль', 'reg', 'регистрация', 'minvb'],
      'bicolors-image_car__24vb': ['картинка', 'изображение', 'image', 'picture', 'car', 'автомобиль', 'reg', 'регистрация', '24vb'],
      'bicolors-import': ['импорт', 'import', 'закачать', 'minvb'],
      'bicolors-import__24vb': ['импорт', 'import', 'закачать', '24vb'],
      'bicolors-insurance': ['страховка', 'insurance', 'minvb'],
      'bicolors-insurance__24vb': ['страховка', 'insurance', '24vb'],
      'bicolors-integration': ['интеграция', 'integration', 'minvb'],
      'bicolors-integration__24vb': ['интеграция', 'integration', '24vb'],
      'bicolors-integrationall': ['интеграция', 'integration', 'integrationall', 'генерировать', 'minvb'],
      'bicolors-integrationall__24vb': ['интеграция', 'integration', 'integrationall', 'генерировать', '24vb'],
      'bicolors-lamp': ['лампа', 'lamp', 'minvb'],
      'bicolors-lamp__24vb': ['лампа', 'lamp', '24vb'],
      'bicolors-leasing': ['лизинг', 'leasing', 'компания', 'юридическое', 'minvb'],
      'bicolors-leasing__24vb': ['лизинг', 'leasing', 'компания', 'юридическое', '24vb'],
      'bicolors-lifebuoy': ['круг', 'спасательный', 'help', 'lifebuoy', 'minvb'],
      'bicolors-lifebuoy__24vb': ['круг', 'спасательный', 'help', 'lifebuoy', '24vb'],
      'bicolors-link': ['ссылка', 'link', 'minvb'],
      'bicolors-lightning': ['lightning', 'electro', 'электричество', 'молния', 'minvb'],
      'bicolors-lightning__24vb': ['lightning', 'electro', 'электричество', 'молния', '24vb'],
      'bicolors-link__24vb': ['ссылка', 'link', '24vb'],
      'bicolors-link_remove': ['ссылка', 'link', 'unlink', 'удалить', 'remove', 'minvb'],
      'bicolors-link_remove__24vb': ['ссылка', 'link', 'unlink', 'удалить', 'remove', '24vb'],
      'bicolors-list_checked': ['список', 'list', 'проверено', 'checked', 'принято', 'пройдено', 'завершено', 'minvb'],
      'bicolors-list_checked__24vb': ['список', 'list', 'проверено', 'checked', 'принято', 'пройдено', 'завершено', '24vb'],
      'bicolors-list_numbered': ['список', 'list', 'номер', 'numbered', 'minvb'],
      'bicolors-list_numbered__24vb': ['список', 'list', 'номер', 'numbered', '24vb'],
      'bicolors-lock': ['замок', 'закрыто', 'заблокировано', 'lock', 'minvb'],
      'bicolors-lock__24vb': ['замок', 'закрыто', 'заблокировано', 'lock', '24vb'],
      'bicolors-lock_open': ['замок', 'закрыто', 'заблокировано', 'lock', 'открыто', 'open', 'minvb'],
      'bicolors-lock_open__24vb': ['замок', 'закрыто', 'заблокировано', 'lock', 'открыто', 'open', '24vb'],
      'bicolors-max': ['макс', 'max', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-max__24vb': ['макс', 'max', 'мессенджер', 'messenger', '24vb'],
      'bicolors-megaphone': ['мегафон', 'megaphone', 'рупор', 'громкость', 'minvb'],
      'bicolors-megaphone__24vb': ['мегафон', 'megaphone', 'рупор', 'громкость', '24vb'],
      'bicolors-megaphone_stop': ['мегафон', 'megaphone', 'остановить', 'прекратить', 'стоп', 'stop', 'minvb'],
      'bicolors-megaphone_stop__24vb': ['мегафон', 'megaphone', 'остановить', 'прекратить', 'стоп', 'stop', '24vb'],
      'bicolors-monitor': ['монитор', 'monitor', 'тв', 'tv', 'экран', 'minvb'],
      'bicolors-monitor__24vb': ['монитор', 'monitor', 'тв', 'tv', 'экран', '24vb'],
      'bicolors-menu': ['меню', 'menu', 'minvb'],
      'bicolors-menu__24vb': ['меню', 'menu', '24vb'],
      'bicolors-menu_big': ['меню', 'menu', 'big', 'minvb'],
      'bicolors-menu_big__24vb': ['меню', 'menu', 'big', '24vb'],
      'bicolors-menu_fries': ['меню', 'menu', 'fries', 'minvb'],
      'bicolors-menu_fries__24vb': ['меню', 'menu', 'fries', '24vb'],
      'bicolors-minus': ['минус', 'minus', 'minvb'],
      'bicolors-minus__24vb': ['минус', 'minus', '24vb'],
      'bicolors-mobile': ['телефон', 'phone', 'mobile', 'мобильный', 'minvb'],
      'bicolors-mobile__24vb': ['телефон', 'phone', 'mobile', 'мобильный', '24vb'],
      'bicolors-money': ['монета', 'деньги', 'money', 'minvb'],
      'bicolors-money__24vb': ['монета', 'деньги', 'money', '24vb'],
      'bicolors-newspapper': ['газета', 'newspapper', 'minvb'],
      'bicolors-newspapper__24vb': ['газета', 'newspapper', '24vb'],
      'bicolors-notification': ['уведомление', 'сообщение', 'bell', 'колокольчик', 'notification', 'minvb'],
      'bicolors-notification__24vb': ['уведомление', 'сообщение', 'bell', 'колокольчик', 'notification', '24vb'],
      'bicolors-options': ['опции', 'варианты', 'настройки', 'конфиг', 'options', 'minvb'],
      'bicolors-options__24vb': ['опции', 'варианты', 'настройки', 'конфиг', 'options', '24vb'],
      'bicolors-paragraph': ['paragraph', 'параграф', 'размтека', 'текст', 'редактор', 'minvb'],
      'bicolors-paragraph__24vb': ['paragraph', 'параграф', 'размтека', 'текст', 'редактор', '24vb'],
      'bicolors-paperclip': ['скрепка', 'прикреплять', 'paperclip', 'minvb'],
      'bicolors-paperclip__24vb': ['скрепка', 'прикреплять', 'paperclip', '24vb'],
      'bicolors-pause': ['пауза', 'pause', 'minvb'],
      'bicolors-pause__24vb': ['пауза', 'pause', '24vb'],
      'bicolors-phone': ['телефон', 'phone', 'minvb'],
      'bicolors-phone__24vb': ['телефон', 'phone', '24vb'],
      'bicolors-photo': ['фото', 'иpображение', 'photo', 'minvb'],
      'bicolors-photo__24vb': ['фото', 'иpображение', 'photo', '24vb'],
      'bicolors-pin': ['pin', 'карта', 'map', 'baloon', 'minvb'],
      'bicolors-pin__24vb': ['pin', 'карта', 'map', 'baloon', '24vb'],
      'bicolors-plan': ['план', 'plan', 'minvb'],
      'bicolors-plan__24vb': ['план', 'plan', '24vb'],
      'bicolors-play': ['начать', 'проиграть', 'play', 'minvb'],
      'bicolors-play_1_5x': ['начать', 'проиграть', 'play', '1.5x', 'minvb'],
      'bicolors-play_1_5x__24vb': ['начать', 'проиграть', 'play', '1.5x', '24vb'],
      'bicolors-play_2x': ['начать', 'проиграть', 'play', '2x', 'minvb'],
      'bicolors-play_2x__24vb': ['начать', 'проиграть', 'play', '2x', '24vb', 'minvb'],
      'bicolors-play__24vb': ['начать', 'проиграть', 'play', '24vb'],
      'bicolors-play_next': ['начать', 'проиграть', 'play', 'next', 'minvb'],
      'bicolors-play_next__24vb': ['начать', 'проиграть', 'play', 'next', '24vb'],
      'bicolors-plus': ['plus', 'плюс', 'minvb'],
      'bicolors-plus__24vb': ['plus', 'плюс', '24vb'],
      'bicolors-presentation': ['презентация', 'представление', 'presentation', 'minvb'],
      'bicolors-presentation__24vb': ['презентация', 'представление', 'presentation', '24vb'],
      'bicolors-printer': ['принтер', 'напечатать', 'printer', 'minvb'],
      'bicolors-printer__24vb': ['принтер', 'напечатать', 'printer', '24vb'],
      'bicolors-qr-code': ['qr', 'код', 'code', 'qr-code', 'qrcode', 'minvb'],
      'bicolors-qr-code__24vb': ['qr', 'код', 'code', 'qr-code', 'qrcode', '24vb'],
      'bicolors-questions': ['questions', 'вопрос', 'circle', 'круг', 'minvb'],
      'bicolors-questions__24vb': ['questions', 'вопрос', 'circle', 'круг', '24vb'],
      'bicolors-questions_full': ['questions', 'вопрос', 'circle', 'круг', 'полный', 'заполненый', 'full', 'minvb'],
      'bicolors-questions_full__24vb': ['questions', 'вопрос', 'circle', 'круг', 'полный', 'заполненый', 'full', '24vb'],
      'bicolors-radio': ['радио', 'аудио', 'звук', 'radio', 'minvb'],
      'bicolors-radio__24vb': ['радио', 'аудио', 'звук', 'radio', '24vb'],
      'bicolors-rocket': ['ракета', 'старт', 'rocket', 'minvb'],
      'bicolors-rocket__24vb': ['ракета', 'старт', 'rocket', '24vb'],
      'bicolors-square_exclamation': ['exclamation', 'sign', 'восклицательный', 'знак', 'квадрат', 'square', 'minvb'],
      'bicolors-square_exclamation__24vb': ['exclamation', 'sign', 'восклицательный', 'знак', 'квадрат', 'square', '24vb'],
      'bicolors-search': ['поиск', 'search', 'лупа', 'minvb'],
      'bicolors-search__24vb': ['поиск', 'search', 'лупа', '24vb'],
      'bicolors-search_stars': ['поиск', 'search', 'лупа', 'stars', 'звезды', 'ai', 'ии', 'minvb'],
      'bicolors-search_stars__24vb': ['поиск', 'search', 'лупа', 'stars', 'звезды', 'ai', 'ии', '24vb'],
      'bicolors-search_plus': ['поиск', 'search', 'лупа', 'плюс', 'plus', 'minvb'],
      'bicolors-search_plus__24vb': ['поиск', 'search', 'лупа', 'плюс', 'plus', '24vb'],
      'bicolors-seat': ['seat', 'сидушка', 'сиденье', 'обивка', 'место', 'minvb'],
      'bicolors-seat__24vb': ['seat', 'сидушка', 'сиденье', 'обивка', 'место', '24vb'],
      'bicolors-send': ['send', 'отправить', 'enter', 'minvb'],
      'bicolors-send__24vb': ['send', 'отправить', 'enter', '24vb'],
      'bicolors-service_plus': ['сервис', 'услуга', 'service', 'plus', 'плюс', 'minvb'],
      'bicolors-service_plus__24vb': ['сервис', 'услуга', 'service', 'plus', 'плюс', '24vb'],
      'bicolors-service_rub': ['сервис', 'услуга', 'service', 'rub', 'руб', 'minvb'],
      'bicolors-service_rub__24vb': ['сервис', 'услуга', 'service', 'rub', 'руб', '24vb'],
      'bicolors-service_time_wait': ['сервис', 'услуга', 'service', 'time', 'wait', 'prolong', 'ожидание', 'продлить', 'minvb'],
      'bicolors-service_time_wait__24vb': ['сервис', 'услуга', 'service', 'time', 'wait', 'prolong', 'ожидание', 'продлить', '24vb'],
      'bicolors-share': ['поделиться', 'share', 'minvb'],
      'bicolors-share__24vb': ['поделиться', 'share', '24vb'],
      'bicolors-shield': ['щит', 'защита', 'безопасность', 'shield', 'defence', 'protection', 'minvb'],
      'bicolors-shield__24vb': ['щит', 'защита', 'безопасность', 'shield', 'defence', 'protection', '24vb'],
      'bicolors-shield_plus': ['щит', 'защита', 'безопасность', 'shield', 'defence', 'protection', 'плюс', 'minvb'],
      'bicolors-shield_plus__24vb': ['щит', 'защита', 'безопасность', 'shield', 'defence', 'protection', 'плюс', '24vb'],
      'bicolors-skype': ['скайп', 'skype', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-skype__24vb': ['скайп', 'skype', 'мессенджер', 'messenger', '24vb'],
      'bicolors-sms': ['смс', 'сообщение', 'sms', 'minvb'],
      'bicolors-sms__24vb': ['смс', 'сообщение', 'sms', '24vb'],
      'bicolors-sms_check': ['смс', 'сообщение', 'sms', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-sms_check__24vb': ['смс', 'сообщение', 'sms', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-social': ['сети', 'социальные', 'social', 'minvb'],
      'bicolors-social__24vb': ['сети', 'социальные', 'social', '24vb'],
      'bicolors-sort_asc': ['сортировка', 'sort', 'возрастание', 'увеличение', 'asc', 'minvb'],
      'bicolors-sort_asc__24vb': ['сортировка', 'sort', 'возрастание', 'увеличение', 'asc', '24vb'],
      'bicolors-sort_az': ['сортировка', 'sort', 'возрастание', 'увеличение', 'az', 'minvb'],
      'bicolors-sort_az__24vb': ['сортировка', 'sort', 'возрастание', 'увеличение', 'az', '24vb'],
      'bicolors-sort_desc': ['сортировка', 'sort', 'уменьшение', 'убывание', 'desc', 'minvb'],
      'bicolors-sort_desc__24vb': ['сортировка', 'sort', 'уменьшение', 'убывание', 'desc', '24vb'],
      'bicolors-sort_za': ['сортировка', 'sort', 'уменьшение', 'убывание', 'za', 'minvb'],
      'bicolors-sort_za__24vb': ['сортировка', 'sort', 'уменьшение', 'убывание', 'za', '24vb'],
      'bicolors-spy': ['скрыто', 'скрыть', 'шпион', 'spy', 'minvb'],
      'bicolors-spy__24vb': ['скрыто', 'скрыть', 'шпион', 'spy', '24vb'],
      'bicolors-square-arrow-thin_up-right': ['квадрат', 'square', 'right', 'arrow', 'up', 'вправо', 'стрелка', 'вверх', 'minvb'],
      'bicolors-square-arrow-thin_up-right__24vb': ['квадрат', 'square', 'right', 'arrow', 'up', 'вправо', 'стрелка', 'вверх', '24vb'],
      'bicolors-square_empty': ['квадрат', 'square', 'пустой', 'empty', 'stop', 'стоп', 'остановить', 'minvb'],
      'bicolors-square_empty__24vb': ['квадрат', 'square', 'пустой', 'empty', 'stop', 'стоп', 'остановить', '24vb'],
      'bicolors-square_empty_check': ['квадрат', 'square', 'пустой', 'empty', 'проверка', 'ok', 'принято', 'пройдено', 'завершено', 'check', 'minvb'],
      'bicolors-square_empty_check__24vb': ['квадрат', 'square', 'пустой', 'empty', 'проверка', 'ok', 'принято', 'пройдено', 'завершено', 'check', '24vb'],
      'bicolors-square_rotate_left': ['квадрат', 'square', 'rotate', 'повернуть', 'картинка', 'images', 'влево', 'minvb'],
      'bicolors-square_rotate_left__24vb': ['квадрат', 'square', 'rotate', 'повернуть', 'картинка', 'images', 'влево', '24vb'],
      'bicolors-stamp_check': ['stamp', 'штамп', 'check', 'ok', 'принято', 'результат', 'пройдено', 'завершено', 'minvb'],
      'bicolors-stamp_check__24vb': ['stamp', 'штамп', 'check', 'ok', 'принято', 'результат', 'пройдено', 'завершено', '24vb'],
      'bicolors-stamp_100pr': ['печать', 'stamp', 'штамп', '100', 'percent', 'minvb'],
      'bicolors-stamp_100pr__24vb': ['печать', 'stamp', 'штамп', '100', 'percent', '24vb'],
      'bicolors-stamp_award': ['печать', 'stamp', 'штамп', 'награда', 'приз', 'award', 'minvb'],
      'bicolors-stamp_award__24vb': ['печать', 'stamp', 'штамп', 'награда', 'приз', 'award', '24vb'],
      'bicolors-stamp_bonus': ['печать', 'stamp', 'штамп', 'bonus', 'minvb'],
      'bicolors-stamp_bonus__24vb': ['печать', 'stamp', 'штамп', 'bonus', '24vb'],
      'bicolors-star': ['рейтинг', 'звезда', 'star', 'minvb'],
      'bicolors-star__24vb': ['рейтинг', 'звезда', 'star', '24vb'],
      'bicolors-star_full': ['рейтинг', 'звезда', 'star', 'полная', 'full', 'minvb'],
      'bicolors-star_full__24vb': ['рейтинг', 'звезда', 'star', 'полная', 'full', '24vb'],
      'bicolors-star_half': ['рейтинг', 'звезда', 'star', 'половина', 'half', 'minvb'],
      'bicolors-star_half__24vb': ['рейтинг', 'звезда', 'star', 'половина', 'half', '24vb'],
      'bicolors-stars': ['рейтинг', 'звезда', 'звезды', 'stars', 'minvb'],
      'bicolors-stars__24vb': ['рейтинг', 'звезда', 'звезды', 'stars', '24vb'],
      'bicolors-start': ['пуск', 'начало', 'запуск', 'start', 'minvb'],
      'bicolors-start__24vb': ['пуск', 'начало', 'запуск', 'start', '24vb'],
      'bicolors-sunwatch': ['sunwatch', 'время', 'clock', 'часы', 'minvb'],
      'bicolors-sunwatch__24vb': ['sunwatch', 'время', 'clock', 'часы', '24vb'],
      'bicolors-table': ['таблица', 'table', 'minvb'],
      'bicolors-table__24vb': ['таблица', 'table', '24vb'],
      'bicolors-tag': ['тег', 'тэг', 'tag', 'minvb'],
      'bicolors-tag__24vb': ['тег', 'тэг', 'tag', '24vb'],
      'bicolors-tags': ['тег', 'тэг', 'теги', 'tags', 'minvb'],
      'bicolors-tags__24vb': ['тег', 'тэг', 'теги', 'tags', '24vb'],
      'bicolors-target': ['цель', 'цели', 'target', 'таргет', 'minvb'],
      'bicolors-target__24vb': ['цель', 'цели', 'target', 'таргет', '24vb'],
      'bicolors-teach': ['учить', 'teach', 'minvb'],
      'bicolors-teach__24vb': ['учить', 'teach', '24vb'],
      'bicolors-telegram': ['telegram', 'телега', 'отправить', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-telegram__24vb': ['telegram', 'телега', 'отправить', 'мессенджер', 'messenger', '24vb'],
      'bicolors-telegram_circle': ['telegram', 'телега', 'круг', 'circle', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-telegram_circle__24vb': ['telegram', 'телега', 'круг', 'circle', 'мессенджер', 'messenger', '24vb'],
      'bicolors-telegram_circle_delete': ['telegram', 'телега', 'круг', 'circle', 'delete', 'удалить', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-telegram_circle_delete__24vb': ['telegram', 'телега', 'круг', 'circle', 'delete', 'удалить', 'мессенджер', 'messenger', '24vb'],
      'bicolors-testdrive': ['тестдрайв', 'руль', 'testdrive', 'minvb'],
      'bicolors-testdrive__24vb': ['тестдрайв', 'руль', 'testdrive', '24vb'],
      'bicolors-time': ['время', 'часы', 'time', 'clock', 'minvb'],
      'bicolors-time__24vb': ['время', 'часы', 'time', 'clock', '24vb'],
      'bicolors-time_wait': ['время', 'часы', 'time', 'wait', 'clock', 'prolong', 'продлить', 'minvb'],
      'bicolors-time_wait__24vb': ['время', 'часы', 'time', 'wait', 'clock', 'prolong', 'продлить', '24vb'],
      'bicolors-timeback': ['обратно', 'обратный', 'время', 'назад', 'timeback', 'clock', 'часы', 'история', 'minvb'],
      'bicolors-timeback__24vb': ['обратно', 'обратный', 'время', 'назад', 'timeback', 'clock', 'часы', 'история', '24vb'],
      'bicolors-tv': ['tv', 'телевизор', 'minvb'],
      'bicolors-tv__24vb': ['tv', 'телевизор', '24vb'],
      'bicolors-upholstery': ['upholstery', 'сидушка', 'сиденье', 'обивка', 'место', 'minvb'],
      'bicolors-upholstery__24vb': ['upholstery', 'сидушка', 'сиденье', 'обивка', 'место', '24vb'],
      'bicolors-user_add': ['пользователь', 'user', 'добавить', 'add', 'minvb'],
      'bicolors-user_add__24vb': ['пользователь', 'user', 'добавить', 'add', '24vb'],
      'bicolors-user_card': ['пользователь', 'user', 'карта', 'card', 'minvb'],
      'bicolors-user_card__24vb': ['пользователь', 'user', 'карта', 'card', '24vb'],
      'bicolors-user_cards': ['пользователь', 'user', 'cards', 'minvb'],
      'bicolors-user_cards__24vb': ['пользователь', 'user', 'cards', '24vb'],
      'bicolors-user_circle': ['пользователь', 'user', 'circle', 'круг', 'login', 'minvb'],
      'bicolors-user_circle__24vb': ['пользователь', 'user', 'circle', 'круг', 'login', '24vb'],
      'bicolors-user_change': ['пользователь', 'user', 'изменить', 'менять', 'change', 'arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', 'minvb'],
      'bicolors-user_change__24vb': ['пользователь', 'user', 'изменить', 'менять', 'change', 'arrows', 'перезагрузка', 'стрелка', 'перезагрузить', 'reload', 'обновить', '24vb'],
      'bicolors-user_check': ['пользователь', 'user', 'проверка', 'ok', 'check', 'minvb'],
      'bicolors-user_check__24vb': ['пользователь', 'user', 'проверка', 'ok', 'check', '24vb'],
      'bicolors-user_edit': ['пользователь', 'user', 'редактировать', 'править', 'edit', 'minvb'],
      'bicolors-user_edit__24vb': ['пользователь', 'user', 'редактировать', 'править', 'edit', '24vb'],
      'bicolors-user_lk': ['пользователь', 'user', 'личный кабинет', 'lk', 'minvb'],
      'bicolors-user_lk__24vb': ['пользователь', 'user', 'личный кабинет', 'lk', '24vb'],
      'bicolors-user_lk_service': ['пользователь', 'user', 'личный кабинет', 'lk', 'сервис', 'услуга', 'service', 'minvb'],
      'bicolors-user_lk_service__24vb': ['пользователь', 'user', 'личный кабинет', 'lk', 'сервис', 'услуга', 'service', '24vb'],
      'bicolors-user_manager': ['пользователь', 'user', 'менеджер', 'manager', 'minvb'],
      'bicolors-user_manager__24vb': ['пользователь', 'user', 'менеджер', 'manager', '24vb'],
      'bicolors-user_question': ['пользователь', 'user', 'вопрос', 'question', 'minvb'],
      'bicolors-user_question__24vb': ['пользователь', 'user', 'вопрос', 'question', '24vb'],
      'bicolors-user_stars': ['пользователь', 'user', 'звезда', 'звезды', 'stars', 'minvb'],
      'bicolors-user_stars__24vb': ['пользователь', 'user', 'звезда', 'звезды', 'stars', '24vb'],
      'bicolors-valute_amd': ['валюта', 'valute', 'армянский', 'драм', 'amd', 'minvb'],
      'bicolors-valute_amd__24vb': ['валюта', 'valute', 'армянский', 'драм', 'amd', '24vb'],
      'bicolors-valute_byn': ['валюта', 'valute', 'беларусский', 'byn', 'minvb'],
      'bicolors-valute_byn__24vb': ['валюта', 'valute', 'беларусский', 'byn', '24vb'],
      'bicolors-valute_euro': ['валюта', 'valute', 'евро', 'euro', 'minvb'],
      'bicolors-valute_euro__24vb': ['валюта', 'valute', 'евро', 'euro', '24vb'],
      'bicolors-valute_kgs': ['валюта', 'valute', 'сом', 'киргизский', 'kgs', 'minvb'],
      'bicolors-valute_kgs__24vb': ['валюта', 'valute', 'сом', 'киргизский', 'kgs', '24vb'],
      'bicolors-valute_kzt': ['валюта', 'valute', 'тенге', 'казахстанский', 'kzt', 'minvb'],
      'bicolors-valute_kzt__24vb': ['валюта', 'valute', 'тенге', 'казахстанский', 'kzt', '24vb'],
      'bicolors-valute_rub': ['валюта', 'valute', 'rub', 'руб', 'minvb'],
      'bicolors-valute_rub__24vb': ['валюта', 'valute', 'rub', 'руб', '24vb'],
      'bicolors-valute_usd': ['валюта', 'valute', 'доллар', 'usd', 'minvb'],
      'bicolors-valute_usd__24vb': ['валюта', 'valute', 'доллар', 'usd', '24vb'],
      'bicolors-velocity': ['скорость', 'velocity', 'спидометр', 'minvb'],
      'bicolors-velocity__24vb': ['скорость', 'velocity', 'спидометр', '24vb'],
      'bicolors-viber': ['вайбер', 'viber', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-viber__24vb': ['вайбер', 'viber', 'мессенджер', 'messenger', '24vb'],
      'bicolors-video': ['видео', 'ютуб', 'youtube', 'video', 'minvb'],
      'bicolors-video__24vb': ['видео', 'ютуб', 'youtube', 'video', '24vb'],
      'bicolors-vk': ['вк', 'вконтакте', 'vk', 'vkontakte', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-vk__24vb': ['вк', 'вконтакте', 'vk', 'vkontakte', 'мессенджер', 'messenger', '24vb'],
      'bicolors-volume': ['звук', 'volume', 'music', 'музыка', 'minvb'],
      'bicolors-volume__24vb': ['звук', 'volume', 'music', 'музыка', '24vb'],
      'bicolors-web': ['страница', 'web', 'minvb'],
      'bicolors-web__24vb': ['страница', 'web', '24vb'],
      'bicolors-weight': ['вес', 'weight', 'minvb'],
      'bicolors-weight__24vb': ['вес', 'weight', '24vb'],
      'bicolors-whatsapp': ['ватсап', 'whatsapp', 'мессенджер', 'messenger', 'minvb'],
      'bicolors-whatsapp__24vb': ['ватсап', 'whatsapp', 'мессенджер', 'messenger', '24vb'],
      'bicolors-wheels_paired': ['колеса', 'wheels', 'пара', 'paired', 'minvb'],
      'bicolors-wheels_paired__24vb': ['колеса', 'wheels', 'пара', 'paired', '24vb'],
      'bicolors-widgets': ['виджет', 'widgets', 'minvb'],
      'bicolors-widgets__24vb': ['виджет', 'widgets', '24vb'],
      'bicolors-width': ['ширина', 'width', 'minvb'],
      'bicolors-width__24vb': ['ширина', 'width', '24vb'],
      'bicolors-yandex': ['яндекс', 'yandex', 'minvb'],
      'bicolors-yandex__24vb': ['яндекс', 'yandex', '24vb']
    };
    childrens.forEach(function (children) {
      var iconKey = children.querySelector('.js-icon-box');
      if (iconKey) {
        var classes = children.classList;
        for (var key in itemsObject) {
          if (itemsObject.hasOwnProperty(key)) {
            if (classes.contains(key)) {
              iconKey.setAttribute('title', itemsObject[key].join(', '));
            }
          }
        }
      }
    });
    $('.js-icon-box').popover('dispose');
    $('.js-icon-box').popover({
      sanitize: false,
      html: true,
      container: "body",
      trigger: "click"
    });
    $('.js-icon-box').on('shown.bs.popover', function (e) {
      $('.js-copyToClipboard').click(function (e) {
        var clipText = this.getAttribute('data-clipboard-text');
        navigator.clipboard.writeText(clipText).then(function () {
          console.log('Async: Copying to clipboard was successful!');
        });
        this.classList.add('btn-success');
        $('.js-icon-box').popover('hide');
        $('.toast').toast('show');
      });
      $('.js-popover-close').click(function (e) {
        $('.js-icon-box').popover('hide');
      });
      return;
    });
    inputField.addEventListener('input', function () {
      var inputValue = inputField.value.toLowerCase();
      childrens.forEach(function (child) {
        return child.style.display = 'none';
      });
      for (var key in itemsObject) {
        if (itemsObject[key].some(function (value) {
          return value.includes(inputValue);
        })) {
          var matchingChild = parent.querySelector(".".concat(key));
          if (matchingChild) {
            matchingChild.style.display = 'block';
            // hasVisibleItems = true;
          }
        }
      }
      // applyCheckboxFilter(hasVisibleItems);
    });
    // function applyCheckboxFilter(hasVisibleItems = true) {
    //   const isChecked = checkbox.checked;

    //   childrens.forEach(child => {
    //       const classes = child.classList;

    //       let hasMinvb = false;
    //       for (const key in itemsObject) {
    //           if (itemsObject.hasOwnProperty(key) && classes.contains(key)) {
    //               if (itemsObject[key].includes('minvb')) {
    //                   hasMinvb = true;
    //                   break;
    //               }
    //           }
    //       }

    //       if (!isChecked && hasMinvb) {
    //           child.style.display = 'none'; // Скрываем, если "minvb" есть и чекбокс не активен
    //       } else if (hasVisibleItems || !inputField.value.trim()) {
    //           child.style.display = ''; // Показываем, если чекбокс активен или нет "minvb"
    //       } else {
    //           child.style.display = 'none'; // Скрываем, если элемент не прошел фильтр поиска
    //       }
    //   });
    // }

    // checkbox.addEventListener('change', () => {
    //     applyCheckboxFilter();
    // });

    // customClassInput.addEventListener('input', () => {
    //   const customClassValue = customClassInput.value;
    //   const iconBoxes = document.querySelectorAll('.js-icon-box');

    //   iconBoxes.forEach(iconBox => {
    //       const svgIcons = iconBox.querySelectorAll('.svg--icon');

    //       svgIcons.forEach(svgIconElement => {

    //           // Добавляем новый класс, если введено значение
    //           if (customClassValue) {
    //               svgIconElement.classList.add(`${customClassValue} `);
    //           }
    //       });
    //   });
    // });

    // applyCheckboxFilter(false);
  }

  function init() {
    $('[data-toggle="tooltip"]').tooltip();
    $('[data-toggle="popover"]').popover();
    $('.js-icon-box').popover({
      sanitize: false,
      html: true,
      container: "body",
      trigger: "click"
    });
    $('.js-icon-box').on('shown.bs.popover', function (e) {
      $('.js-copyToClipboard').click(function (e) {
        var clipText = this.getAttribute('data-clipboard-text');
        navigator.clipboard.writeText(clipText).then(function () {
          console.log('Async: Copying to clipboard was successful!');
        });
        this.classList.add('btn-success');
        $('.js-icon-box').popover('hide');
        $('.toast').toast('show');
      });
      return;
    });
    $('.js-toast-btn').click(function (e) {
      $('#js-toast').toast('show');
    });
    $('.selectpicker').selectpicker();
    $('.js-copy-to-clipboard').click(function (e) {
      var $this = $(this);
      var successClass = $this.hasClass('btn-icon') ? 'btn-icon__success' : 'text-success';
      $this.addClass(successClass);
      setTimeout(function () {
        $this.removeClass(successClass);
      }, 3000);
      $('#liveToast2').toast('show');
    });
  }

  function AutoresizeTextarea() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var _options$selector = options.selector,
      selector = _options$selector === void 0 ? '.js-formControl__resize' : _options$selector,
      _options$context = options.context,
      context = _options$context === void 0 ? document : _options$context,
      _options$minHeight = options.minHeight,
      minHeight = _options$minHeight === void 0 ? null : _options$minHeight,
      _options$maxHeight = options.maxHeight,
      maxHeight = _options$maxHeight === void 0 ? null : _options$maxHeight,
      _options$onResize = options.onResize,
      onResize = _options$onResize === void 0 ? null : _options$onResize,
      _options$debug = options.debug,
      debug = _options$debug === void 0 ? false : _options$debug;
    function log() {
      if (debug) {
        var _console;
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        (_console = console).log.apply(_console, ['[AutoresizeTextarea]'].concat(args));
      }
    }
    var searchContext;
    if (context instanceof Element || context instanceof Document) {
      searchContext = context;
      log('Контекст – DOM-элемент/документ');
    } else if (typeof context === 'string') {
      searchContext = document.querySelector(context);
      log('Контекст – CSS-селектор, найден:', !!searchContext);
      if (!searchContext) {
        console.warn('[AutoresizeTextarea] Контекст не найден:', context);
        return;
      }
    } else {
      searchContext = document;
      log('Контекст – document по умолчанию');
    }
    var elements = searchContext.querySelectorAll(selector);
    log('Найдено элементов:', elements.length);
    if (elements.length === 0) {
      console.warn('[AutoresizeTextarea] Не найдено ни одного элемента по селектору:', selector);
      return;
    }

    // Фабрика для создания функции resize с текущими параметрами
    function createResize(textarea, minH, maxH, onResizeCb, debugFlag) {
      return function resize() {
        // Сбрасываем высоту, чтобы scrollHeight стал актуальным
        textarea.style.height = 'auto';
        // scrollHeight включает padding и border (в зависимости от box-sizing, но это стандартно)
        var newHeight = textarea.scrollHeight;
        if (debugFlag) {
          console.log('[AutoresizeTextarea] scrollHeight:', newHeight);
        }

        // Применяем ограничения
        if (minH !== null) {
          newHeight = Math.max(newHeight, minH);
        }
        if (maxH !== null) {
          newHeight = Math.min(newHeight, maxH);
        }

        // Устанавливаем высоту
        textarea.style.height = newHeight + 'px';

        // Управление прокруткой
        if (maxH !== null && newHeight >= maxH) {
          textarea.style.overflowY = 'auto';
        } else {
          textarea.style.overflowY = 'hidden';
        }
        if (debugFlag) {
          console.log('[AutoresizeTextarea] итоговая высота:', newHeight);
        }
        if (onResizeCb && typeof onResizeCb === 'function') {
          onResizeCb(textarea, newHeight);
        }
      };
    }
    elements.forEach(function (textarea) {
      // Если элемент уже инициализирован – обновляем параметры
      if (textarea.hasAttribute('data-autoresize-initialized')) {
        log('Элемент уже инициализирован, обновляем параметры');
        var newResize = createResize(textarea, minHeight, maxHeight, onResize, debug);
        textarea.updateAutoresize = newResize;
        newResize(); // применяем сразу
        return;
      }

      // Первичная инициализация
      log('Инициализация нового элемента');
      var resizeFn = createResize(textarea, minHeight, maxHeight, onResize, debug);
      textarea.updateAutoresize = resizeFn;

      // Начальные стили
      textarea.style.overflowY = 'hidden';
      resizeFn();

      // Подписка на события
      var handler = function handler() {
        return textarea.updateAutoresize();
      };
      textarea.addEventListener('input', handler);
      textarea.addEventListener('change', handler);
      textarea.addEventListener('propertychange', handler);

      // Сохраняем обработчик на случай, если понадобится удалить
      textarea._autoresizeHandler = handler;
      textarea.setAttribute('data-autoresize-initialized', 'true');
      log('Элемент успешно инициализирован');
    });
  }

  /**
   * Функция для кастомной загрузки файлов с поддержкой динамически добавляемых элементов
   *
   * ИСПОЛЬЗОВАНИЕ: https://infotech-ru.github.io/dsf-common-ui/forms.html#upload
   *
   * <div class="js-customFileUploadItem">
   *  <?= $form->field($model, 'file', ['options' => ['class' => 'd-none js-customFileUploadItem']])->fileInput(['class' => 'form-control js-customFileUploadInput', id="<?= $this->getId() ?>"])->label(false); ?>
   *  <label class="btn-download btn-download__large w-100p" for="<?= $this->getId() ?>">
   *    <span class="btn-download_inner">
   *      <?= Icons::wrapper('bicolors-doc__24vb', ['class' => 'svg--icon svg--icon__h21']) ?>
   *      <span class="btn-text"><?= Yii::t('app', 'Добавить файл') ?></span>
   *    </span>
   *  </label>
   *    <div class="d-flex align-center gap-5 pt-5 pb-5 d-none js-fileUploadLabel">
   *      <?= Icons::wrapper('bicolors-doc__24vb', ['class' => 'svg--icon svg--icon__20']) ?>
   *    <div class="js-fileUploadLabelText"></div>
   *  </div>
   *  <div class="fz11 text-grey4 mt-10">
   *    <?= Yii::t('app', 'Типы файлов *.pdf, *.doc, *.docx, *.jpg, *.jpeg, *.png, *.xls, *.xlsx, *.zip, *.rar, *.odd, *.txt. Макс. размер 80 Mb') ?>
   *  </div>
   *</div>
   *
   * Инициализация:
   *
   * // Простая инициализация со значениями по умолчанию
   * CustomFileUpload();
   *
   * // Или с кастомными настройками
   * const fileUpload = CustomFileUpload({
   *   inputSelector: '.custom-file-input',
   *   itemSelector: '.file-upload-item',
   *   labelSelector: '.file-label',
   *   labelTextSelector: '.file-name',
   *   hideClass: 'is-hidden'
   * });
   *
   * 3. Динамическое добавление элементов:
   *
   * // Элементы, добавленные после инициализации, будут работать автоматически
   * const newElement = document.createElement('div');
   * newElement.className = 'js-customFileUploadItem';
   * newElement.innerHTML = `...`;
   * document.body.appendChild(newElement);
   *
   * 4. Публичные методы (при использовании с options):
   *
   * fileUpload.addItem(element)    - ручное добавление обработчика к элементу
   * fileUpload.destroy()           - удаление всех обработчиков
   *
   * КЛАССЫ ПО УМОЛЧАНИЮ:
   * - .js-customFileUploadInput   - поле input type="file"
   * - .js-customFileUploadItem    - контейнер элемента загрузки
   * - .js-fileUploadLabel         - метка для отображения имени файла
   * - .js-fileUploadLabelText     - текст внутри метки
   * - .d-none                     - класс для скрытия элементов (по умолчанию)
   */

  function isFileAccepted(file, acceptAttr) {
    if (!acceptAttr) return true;
    var rules = acceptAttr.split(",").map(function (r) {
      return r.trim().toLowerCase();
    }).filter(Boolean);
    if (rules.length === 0) return true;
    var fileName = file.name.toLowerCase();
    var fileMime = (file.type || "").toLowerCase();
    return rules.some(function (rule) {
      if (rule.startsWith(".")) {
        return fileName.endsWith(rule);
      }
      if (rule.endsWith("/*")) {
        return fileMime.startsWith(rule.slice(0, -1));
      }
      if (rule.includes("/")) {
        return fileMime === rule;
      }
      return fileName.endsWith("." + rule);
    });
  }
  function CustomFileUpload() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var _options$inputSelecto = options.inputSelector,
      inputSelector = _options$inputSelecto === void 0 ? ".js-customFileUploadInput" : _options$inputSelecto,
      _options$itemSelector = options.itemSelector,
      itemSelector = _options$itemSelector === void 0 ? ".js-customFileUploadItem" : _options$itemSelector,
      _options$labelSelecto = options.labelSelector,
      labelSelector = _options$labelSelecto === void 0 ? ".js-fileUploadLabel" : _options$labelSelecto,
      _options$labelTextSel = options.labelTextSelector,
      labelTextSelector = _options$labelTextSel === void 0 ? ".js-fileUploadLabelText" : _options$labelTextSel,
      _options$container = options.container,
      container = _options$container === void 0 ? document.body : _options$container,
      _options$hideClass = options.hideClass,
      hideClass = _options$hideClass === void 0 ? "d-none" : _options$hideClass,
      _options$invalidMessa = options.invalidMessage,
      invalidMessage = _options$invalidMessa === void 0 ? "Недопустимый формат файла" : _options$invalidMessa,
      _options$clearInvalid = options.clearInvalid,
      clearInvalid = _options$clearInvalid === void 0 ? true : _options$clearInvalid,
      _options$invalidClass = options.invalidClass,
      invalidClass = _options$invalidClass === void 0 ? "svg-danger" : _options$invalidClass,
      _options$invalidTextC = options.invalidTextClass,
      invalidTextClass = _options$invalidTextC === void 0 ? "text-danger" : _options$invalidTextC;
    container.addEventListener("change", handleFileInputChange);
    initializeExistingElements();
    function handleFileInputChange(event) {
      var input = event.target;
      if (!input.matches(inputSelector)) return;
      var fieldUploadSelectorItem = input.closest(itemSelector);
      if (!fieldUploadSelectorItem) {
        console.warn("No parent element with selector \"".concat(itemSelector, "\" found for input"));
        return;
      }
      updateFileDisplay(fieldUploadSelectorItem, input);
    }
    function updateFileDisplay(item, input) {
      var file = input.files.item(0);
      var fileUploadLabel = item.querySelector(labelSelector);
      var fileUploadLabelText = item.querySelector(labelTextSelector);
      var accept = input.getAttribute("accept");
      var hasFile = !!(file && file.name);
      var isInvalid = hasFile && !isFileAccepted(file, accept);
      if (fileUploadLabel) {
        fileUploadLabel.classList.toggle(hideClass, !hasFile);
        fileUploadLabel.classList.toggle(invalidClass, isInvalid);
      }
      if (fileUploadLabelText) {
        if (hasFile) {
          fileUploadLabelText.textContent = isInvalid ? input.dataset.invalidFileMessage || invalidMessage : file.name;
        } else {
          fileUploadLabelText.textContent = "";
        }
        // красный текст только когда файл недопустим
        fileUploadLabelText.classList.toggle(invalidTextClass, isInvalid);
      }
      if (isInvalid && clearInvalid) {
        input.value = "";
      }
    }
    function initializeExistingElements() {
      var fieldUploadSelectorItems = document.querySelectorAll(itemSelector);
      fieldUploadSelectorItems.forEach(function (item, index) {
        var input = item.querySelector(inputSelector);
        if (!input) {
          console.warn("No input with selector \"".concat(inputSelector, "\" found in item ").concat(index));
          return;
        }
        updateFileDisplay(item, input);
      });
    }
    function addItem(element) {
      var input = element.querySelector(inputSelector);
      if (!input) {
        console.warn("No input with selector \"".concat(inputSelector, "\" found in provided element"));
        return;
      }
      if (input.dataset.customFileUploadInitialized) {
        return;
      }
      input.addEventListener("change", function (event) {
        var fieldUploadSelectorItem = event.target.closest(itemSelector);
        if (fieldUploadSelectorItem) {
          updateFileDisplay(fieldUploadSelectorItem, event.target);
        }
      });
      input.dataset.customFileUploadInitialized = "true";
      updateFileDisplay(element, input);
    }
    function destroy() {
      container.removeEventListener("change", handleFileInputChange);
    }
    return {
      addItem: addItem,
      destroy: destroy,
      updateFileDisplay: updateFileDisplay
    };
  }

  var translated = new Map();

  /*

  Перевод для js

  Пример:

  t(['Дилер', 'Валюта']) // запуск перевода - аякс-запрос на бэк. Язык указывать не надо — будет использовать текущий. На бэке yii::t
      .then(r => {
          // перевод готов
          console.log(r); // { 'Дилер': 'Dealer', 'Валюта': 'Currency' }
          console.log(t('Дилер')); // 'Dealer'
          t(['Дилер']); // повторного запроса не будет
      });

  Пример 2:

  t(['Дилер']);

  console.log(t('Дилер')); // вернёт оригинальную строку - запрос ещё не прошёл

  $(button).on('click', function() {
      console.log(t('Дилер')); // скорее всего перевод уже будет готов
  });

  Пример 3 (перевод с параметрами):

  const T_CONFIRM_ALL = { message: 'После нажатия кнопки «Подтвердить» процесс подтверждения затронет {count, plural, one{# заказ-наряд} few{# заказ-наряда} many{# заказ-нарядов} other{# заказ-нарядов}} по ТО. <br>Все заказ-наряды с ошибками подтверждения будут пропущены.', params: { count: 0 }};
  t([T_CONFIRM_ALL]);

   */

  function t(messages) {
    if (Array.isArray(messages)) {
      if (messages.every(function (i) {
        return _typeof(i) === 'object' ? translated.has(i.message) : translated.has(i);
      })) {
        var result = Object.create(null);
        messages.forEach(function (i) {
          return _typeof(i) === 'object' ? result[i] = translated.get(i.message) : result[i] = translated.get(i);
        });
        return Promise.resolve(result);
      }
      return new Promise(function (resolve) {
        var result = Object.create(null);
        fetch(window.location.origin + '/translate', {
          body: JSON.stringify(_defineProperty({
            messages: messages
          }, $("meta[name=csrf-param]").attr("content"), $("meta[name=csrf-token]").attr("content"))),
          headers: {
            'Content-Type': 'application/json'
          },
          method: 'post'
        }).then(function (r) {
          return r.json();
        }).then(function (r) {
          for (var key in r) {
            result[key] = r[key];
            translated.set(key, r[key]);
          }
          resolve(result);
        })["catch"](function (_) {
          messages.forEach(function (i) {
            return _typeof(i) === 'object' ? result[i.message] = i.message : result[i] = i;
          });
          return resolve(result);
        });
      });
    }
    if (_typeof(messages) === 'object') {
      return translated.has(messages.message) ? translated.get(messages.message) : messages.message;
    }
    return translated.has(messages) ? translated.get(messages) : messages;
  }

  var isListeningDocument = false;
  function initCopyDataAttrToClipboardBtns() {
    if (!isListeningDocument) {
      isListeningDocument = true;
      $("body").on("click", ".js-copy-to-clipboard", function (e) {
        var _e$target$dataset$cop, _e$target$dataset$cop2, _e$target$dataset$cop3, _e$target$dataset$cop4;
        var modalElement = e.target.closest(".modal");
        var copySuccessMessageText = (_e$target$dataset$cop = e.target.dataset.copySuccessMessageText) !== null && _e$target$dataset$cop !== void 0 ? _e$target$dataset$cop : t("Скопировано"),
          copySuccessMessageType = (_e$target$dataset$cop2 = e.target.dataset.copySuccessMessageType) !== null && _e$target$dataset$cop2 !== void 0 ? _e$target$dataset$cop2 : "success",
          copyErrorMessageType = (_e$target$dataset$cop3 = e.target.dataset.copyErrorMessageType) !== null && _e$target$dataset$cop3 !== void 0 ? _e$target$dataset$cop3 : "danger",
          copyErrorMessageText = (_e$target$dataset$cop4 = e.target.dataset.copyErrorMessageText) !== null && _e$target$dataset$cop4 !== void 0 ? _e$target$dataset$cop4 : t("Ошибка");
        var modalForm = null;
        if (!modalElement) {
          modalForm = document.body;
          // console.log('Кликнутый элемент находится в открытом модальном окне');
        } else {
          modalForm = this;
          // console.log('Клик был вне модального окна');
        }
        var text = $(this).data("copy");
        if (!text) {
          var templateId = $(this).data("template-id");
          if (templateId) {
            var templateEl = document.getElementById(templateId);
            if (templateEl) {
              var _templateEl$value;
              // text = templateEl.innerHTML; // или .textContent
              text = (_templateEl$value = templateEl.value) !== null && _templateEl$value !== void 0 ? _templateEl$value : templateEl.textContent;
            } else {
              console.warn("Template with id \"".concat(templateId, "\" not found"));
              showNotification("Шаблон не найден", {
                type: "danger"
              });
              return false;
            }
          } else {
            console.warn("No data-copy or data-template-id provided");
            showNotification("Нет данных для копирования", {
              type: "danger"
            });
            return false;
          }
        }
        Promise.resolve(text).then(function (text) {
          return copyToClipboard(text, modalForm);
        }).then(function () {
          showNotification(copySuccessMessageText, {
            type: copySuccessMessageType
          });
        })["catch"](function (error) {
          console.error("Error while copying text: ", error);
          showNotification(copyErrorMessageText, {
            type: copyErrorMessageType
          });
        });
        return false;
      });
    }
  }

  /**
   * Копирует текст в буфер обмена
   * @param {string} text - Текст для копирования
   */
  function copyToClipboard(text, modalForm) {
    return new Promise(function (resolve, reject) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          return resolve();
        })["catch"](function (error) {
          return reject(error);
        });
      } else {
        try {
          fallbackCopyToClipboard(text, modalForm);
          resolve();
        } catch (err) {
          reject(err);
        }
      }
    });
  }

  /**
   * Fallback-функция для копирования текста в старых браузерах
   * @param {string} text - Текст для копирования
   */
  function fallbackCopyToClipboard(text, modalForm) {
    var textArea = document.createElement("textarea");
    textArea.value = text;
    Object.assign(textArea.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: "2em",
      height: "2em",
      padding: "0",
      border: "none",
      outline: "none",
      boxShadow: "none",
      background: "transparent"
    });
    modalForm.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      var successful = document.execCommand("copy");
      console.log("Fallback: Copying text command was ".concat(successful ? "successful" : "unsuccessful"));
    } catch (err) {
      console.error("Fallback: Oops, unable to copy", err);
      throw err;
    } finally {
      modalForm.removeChild(textArea);
    }
  }

  /**
   * Показывает уведомление
   * @param {string} message - Сообщение для отображения
   * @param {Object} [options] - Дополнительные настройки уведомления.
   * @param {string} [options.type='success'] - Тип уведомления, определяющий его стиль.
   */
  function showNotification(message) {
    var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
      _ref$type = _ref.type,
      type = _ref$type === void 0 ? "success" : _ref$type;
    if (typeof $.notify === "function") {
      $.notify({
        message: message
      }, {
        type: type,
        delay: 2000
      });
    } else {
      console.warn("jQuery Notify is not available. Notification skipped.");
    }
  }

  /**
   * Система логирования и вывода ошибок
   */
  var CollapseLogger = /*#__PURE__*/function () {
    function CollapseLogger() {
      var debug = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      _classCallCheck(this, CollapseLogger);
      this.debug = debug;
      this.prefix = '[TableCollapse]';
    }
    return _createClass(CollapseLogger, [{
      key: "log",
      value: function log() {
        var _console;
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        if (this.debug) (_console = console).log.apply(_console, [this.prefix].concat(args));
      }
    }, {
      key: "warn",
      value: function warn() {
        var _console2;
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }
        if (this.debug) (_console2 = console).warn.apply(_console2, [this.prefix].concat(args));
      }
    }, {
      key: "error",
      value: function error() {
        var _console3;
        for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
          args[_key3] = arguments[_key3];
        }
        (_console3 = console).error.apply(_console3, [this.prefix].concat(args));
      }
    }]);
  }();
  /**
   * Основной класс управления сворачиванием и colspan
   */
  var TableCollapseManager = /*#__PURE__*/function () {
    function TableCollapseManager(options, logger) {
      _classCallCheck(this, TableCollapseManager);
      this.logger = logger;
      this.settings = {
        triggerClass: options.triggerClass || 'js-collapse-trigger',
        addClass: options.addClass || 'd-none',
        removeClass: options.removeClass || '',
        targetGetAttr: 'data-collapse-target-get',
        targetSetAttr: 'data-collapse-target-set',
        colspanSetAttr: 'data-collapse-colspan-set',
        colspanValueAttr: 'data-collapse-colspan-value',
        colspanCalcAttr: 'data-collapse-colspan-calc',
        origColspanAttr: 'data-orig-colspan'
      };
      this.init();
    }
    return _createClass(TableCollapseManager, [{
      key: "init",
      value: function init() {
        var _this = this;
        this.logger.log('Инициализация скрипта с настройками:', this.settings);
        document.addEventListener('click', function (e) {
          var trigger = e.target.closest(".".concat(_this.settings.triggerClass));
          if (trigger) {
            e.preventDefault();
            _this.handleClick(trigger);
          }
        });
        this.storeOriginalColspans();
        this.logger.log('Инициализация завершена.');
      }
    }, {
      key: "storeOriginalColspans",
      value: function storeOriginalColspans() {
        var _this2 = this;
        var count = 0;
        var selectors = [".".concat(this.settings.triggerClass), "[".concat(this.settings.colspanSetAttr, "]")];
        selectors.forEach(function (selector) {
          document.querySelectorAll(selector).forEach(function (el) {
            var cell = el.closest('td, th') || (el.tagName === 'TD' || el.tagName === 'TH' ? el : null);
            if (cell && !cell.hasAttribute(_this2.settings.origColspanAttr)) {
              var orig = cell.colSpan || 1;
              cell.setAttribute(_this2.settings.origColspanAttr, orig);
              count++;
            }
          });
        });
        this.logger.log("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0445 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 colspan: ".concat(count));
      }
    }, {
      key: "handleClick",
      value: function handleClick(trigger) {
        try {
          var group = trigger.getAttribute(this.settings.targetGetAttr);
          if (!group) {
            this.logger.warn('Клик по триггеру без data-collapse-target-get', trigger);
            return;
          }
          this.logger.log("\u041A\u043B\u0438\u043A \u043F\u043E \u0442\u0440\u0438\u0433\u0433\u0435\u0440\u0443. \u0413\u0440\u0443\u043F\u043F\u0430: \"".concat(group, "\""));
          var isCollapsed = this.toggleVisibility(group);
          this.recalculateAllColspans(group);
        } catch (error) {
          this.logger.error('Ошибка при обработке клика:', error);
        }
      }
    }, {
      key: "toggleVisibility",
      value: function toggleVisibility(group) {
        var _this3 = this;
        var targets = document.querySelectorAll("[".concat(this.settings.targetSetAttr, "]"));
        var isCollapsed = false;
        targets.forEach(function (target) {
          var targetGroups = _this3.parseGroups(target.getAttribute(_this3.settings.targetSetAttr));
          if (targetGroups.includes(group)) {
            if (target.classList.contains(_this3.settings.addClass)) {
              target.classList.remove(_this3.settings.addClass);
              if (_this3.settings.removeClass) target.classList.add(_this3.settings.removeClass);
              isCollapsed = false;
            } else {
              target.classList.add(_this3.settings.addClass);
              if (_this3.settings.removeClass) target.classList.remove(_this3.settings.removeClass);
              isCollapsed = true;
            }
          }
        });
        return isCollapsed;
      }
    }, {
      key: "recalculateAllColspans",
      value: function recalculateAllColspans(changedGroup) {
        var _this4 = this;
        var affectedCells = new Set();

        // 1. Родители всех триггеров этой группы
        document.querySelectorAll("[".concat(this.settings.targetGetAttr, "=\"").concat(changedGroup, "\"]")).forEach(function (trg) {
          var parentCell = trg.closest('td, th');
          if (parentCell) affectedCells.add(parentCell);
        });

        // 2. Все ячейки с data-collapse-colspan-set, слушающие эту группу
        document.querySelectorAll("[".concat(this.settings.colspanSetAttr, "]")).forEach(function (cell) {
          var cellGroups = _this4.parseGroups(cell.getAttribute(_this4.settings.colspanSetAttr));
          if (cellGroups.includes(changedGroup)) {
            affectedCells.add(cell);
          }
        });
        this.logger.log("\u041F\u0435\u0440\u0435\u0441\u0447\u0435\u0442 colspan \u0434\u043B\u044F ".concat(affectedCells.size, " \u044F\u0447\u0435\u0435\u043A"));
        affectedCells.forEach(function (cell) {
          try {
            _this4.recalculateCellColspan(cell);
          } catch (error) {
            _this4.logger.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0441\u0447\u0435\u0442\u0430 colspan \u0434\u043B\u044F \u044F\u0447\u0435\u0439\u043A\u0438:", cell, error);
          }
        });
      }
    }, {
      key: "recalculateCellColspan",
      value: function recalculateCellColspan(cell) {
        var origColspan = parseInt(cell.getAttribute(this.settings.origColspanAttr)) || 1;
        var cellGroups = this.parseGroups(cell.getAttribute(this.settings.colspanSetAttr) || '');

        // Добавляем группу, если это родитель триггера
        var triggerInside = cell.querySelector(".".concat(this.settings.triggerClass));
        if (triggerInside) {
          var triggerGroup = triggerInside.getAttribute(this.settings.targetGetAttr);
          if (triggerGroup && !cellGroups.includes(triggerGroup)) {
            cellGroups.push(triggerGroup);
          }
        }
        var totalDelta = 0;
        var _iterator = _createForOfIteratorHelper(cellGroups),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var group = _step.value;
            if (!this.isGroupCollapsed(group)) continue;
            var delta = this.calculateDeltaForGroup(cell, group);
            totalDelta += delta;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        var newColspan = Math.max(1, origColspan + totalDelta);
        if (newColspan !== cell.colSpan) {
          this.logger.log("colspan \u0438\u0437\u043C\u0435\u043D\u0451\u043D: ".concat(cell.colSpan, " \u2192 ").concat(newColspan, " (\u0434\u0435\u043B\u044C\u0442\u0430: ").concat(totalDelta, ")"), cell);
        }
        cell.colSpan = newColspan;
      }
    }, {
      key: "calculateDeltaForGroup",
      value: function calculateDeltaForGroup(cell, group) {
        var triggers = Array.from(document.querySelectorAll("[".concat(this.settings.targetGetAttr, "=\"").concat(group, "\"]")));
        if (triggers.length === 0) {
          this.logger.warn("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0442\u0440\u0438\u0433\u0433\u0435\u0440 \u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u044B \"".concat(group, "\""));
          return 0;
        }
        var isDirectParent = triggers.some(function (trg) {
          return cell.contains(trg);
        });
        var position = this.getCellPositionRelativeToTriggers(cell, triggers);

        // --- Ручной режим (приоритет для любой позиции) ---
        if (cell.hasAttribute(this.settings.colspanValueAttr)) {
          var rawValue = cell.getAttribute(this.settings.colspanValueAttr);
          var value = parseInt(rawValue);
          if (isNaN(value)) {
            this.logger.error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0432 ".concat(this.settings.colspanValueAttr, ": \"").concat(rawValue, "\""), cell);
            return 0;
          }
          this.logger.log("[\u0420\u0443\u0447\u043D\u043E\u0439] \u041F\u043E\u0437\u0438\u0446\u0438\u044F: ".concat(position, ", \u0434\u0435\u043B\u044C\u0442\u0430: ").concat(value));
          return value;
        }

        // --- Ячейка ниже триггера: без ручного режима — игнорируем ---
        if (position === 'below') {
          this.logger.log("[\u0410\u0432\u0442\u043E] \u042F\u0447\u0435\u0439\u043A\u0430 \u043D\u0438\u0436\u0435 \u0442\u0440\u0438\u0433\u0433\u0435\u0440\u0430 \u2014 \u0434\u0435\u043B\u044C\u0442\u0430 0");
          return 0;
        }

        // --- Автоматический режим (родитель и ячейки выше) ---
        var calcMode = (cell.getAttribute(this.settings.colspanCalcAttr) || '').toLowerCase();
        var isAddition = calcMode === 'plus' || calcMode === 'add';

        // Считаем скрытые ячейки в СЛЕДУЮЩЕЙ строке после строки ТРИГГЕРА
        // Если ячейка выше — берём все триггеры группы и суммируем
        // Если родитель — берём только свой триггер
        var autoCount = 0;
        if (isDirectParent) {
          var myTrigger = triggers.find(function (trg) {
            return cell.contains(trg);
          });
          autoCount = this.getAutoHiddenCountInNextRow(group, myTrigger);
        } else {
          // Для ячейки выше — суммируем по всем триггерам группы
          var _iterator2 = _createForOfIteratorHelper(triggers),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var trg = _step2.value;
              autoCount += this.getAutoHiddenCountInNextRow(group, trg);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }

        // Для родителя по умолчанию — вычитание
        if (isDirectParent && !isAddition) {
          this.logger.log("[\u0410\u0432\u0442\u043E] \u0420\u043E\u0434\u0438\u0442\u0435\u043B\u044C (\u0432\u044B\u0447\u0438\u0442\u0430\u043D\u0438\u0435). \u0421\u043A\u0440\u044B\u0442\u043E \u0432 \u0441\u043B\u0435\u0434. \u0441\u0442\u0440\u043E\u043A\u0435: ".concat(autoCount));
          return -autoCount;
        }

        // Для ячеек выше / родителя с plus — режим из атрибута
        if (isAddition) {
          this.logger.log("[\u0410\u0432\u0442\u043E] \u041F\u043E\u0437\u0438\u0446\u0438\u044F: ".concat(position, " (\u0441\u043B\u043E\u0436\u0435\u043D\u0438\u0435). \u0421\u043A\u0440\u044B\u0442\u043E: ").concat(autoCount));
          return autoCount;
        } else {
          this.logger.log("[\u0410\u0432\u0442\u043E] \u041F\u043E\u0437\u0438\u0446\u0438\u044F: ".concat(position, " (\u0432\u044B\u0447\u0438\u0442\u0430\u043D\u0438\u0435). \u0421\u043A\u0440\u044B\u0442\u043E: ").concat(autoCount));
          return -autoCount;
        }
      }

      /**
       * Считает сумму colspan ячеек с нужной группой ТОЛЬКО в следующей строке после строки триггера
       */
    }, {
      key: "getAutoHiddenCountInNextRow",
      value: function getAutoHiddenCountInNextRow(group, trigger) {
        var _this5 = this;
        if (!trigger) return 0;
        var triggerRow = trigger.closest('tr');
        if (!triggerRow) {
          this.logger.warn('Не удалось найти строку триггера', trigger);
          return 0;
        }

        // Ищем следующую строку (tr)
        var nextRow = triggerRow.nextElementSibling;
        while (nextRow && nextRow.tagName !== 'TR') {
          nextRow = nextRow.nextElementSibling;
        }
        if (!nextRow) {
          this.logger.warn('Не найдена следующая строка после триггера', triggerRow);
          return 0;
        }
        var hiddenCount = 0;
        nextRow.querySelectorAll('td, th').forEach(function (nextCell) {
          var nextCellGroups = _this5.parseGroups(nextCell.getAttribute(_this5.settings.targetSetAttr));
          if (nextCellGroups.includes(group)) {
            hiddenCount += nextCell.colSpan || 1;
          }
        });
        return hiddenCount;
      }
    }, {
      key: "getCellPositionRelativeToTriggers",
      value: function getCellPositionRelativeToTriggers(cell, triggers) {
        var cellRow = cell.closest('tr');
        if (!cellRow) return 'unknown';
        var hasAbove = false;
        var hasBelow = false;
        var hasSame = false;
        var _iterator3 = _createForOfIteratorHelper(triggers),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var trigger = _step3.value;
            var triggerRow = trigger.closest('tr');
            if (!triggerRow) continue;
            if (triggerRow === cellRow) {
              hasSame = true;
            } else {
              var pos = triggerRow.compareDocumentPosition(cellRow);
              if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
                hasBelow = true; // Ячейка ниже триггера
              } else if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
                hasAbove = true; // Ячейка выше триггера
              }
            }
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        if (hasSame) return 'same';
        if (hasAbove && !hasBelow) return 'above';
        if (hasBelow && !hasAbove) return 'below';
        return 'mixed';
      }
    }, {
      key: "isGroupCollapsed",
      value: function isGroupCollapsed(group) {
        var targets = document.querySelectorAll("[".concat(this.settings.targetSetAttr, "]"));
        var _iterator4 = _createForOfIteratorHelper(targets),
          _step4;
        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
            var target = _step4.value;
            var targetGroups = this.parseGroups(target.getAttribute(this.settings.targetSetAttr));
            if (targetGroups.includes(group)) {
              return target.classList.contains(this.settings.addClass);
            }
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
        return false;
      }
    }, {
      key: "parseGroups",
      value: function parseGroups(str) {
        if (!str) return [];
        return str.split(/[\s,]+/).map(function (s) {
          return s.trim();
        }).filter(Boolean);
      }
    }]);
  }();
  function initCollapseTableTd() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var logger = new CollapseLogger(options.debug || false);
    logger.log('Запуск инициализации TableCollapse...');
    try {
      var instance = new TableCollapseManager(options, logger);
      logger.log('TableCollapse успешно инициализирован.');
      return instance;
    } catch (error) {
      logger.error('Критическая ошибка при инициализации:', error);
      return null;
    }
  }

  function PreloadAnimation() {
    // Находим все триггеры

    var triggers = document.querySelectorAll('.js-preload-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        // 1. Находим контейнер по id из data-target
        var targetId = this.dataset.target;
        if (!targetId) {
          console.warn('Триггер не имеет data-target');
          return;
        }
        var container = document.getElementById(targetId);
        if (!container) {
          console.warn('Контейнер с id="' + targetId + '" не найден');
          return;
        }

        // 2. Определяем класс для добавления (data-class или 'd-block')
        var className = this.dataset["class"] || 'd-block';

        // 3. Сбрасываем предыдущий таймер, если он ещё активен
        if (container._timeoutId) {
          clearTimeout(container._timeoutId);
          delete container._timeoutId;
        }

        // 4. Удаляем предыдущий добавленный класс, если он отличается от нового
        if (container._preloadingClass && container._preloadingClass !== className) {
          container.classList.remove(container._preloadingClass);
        }

        // 5. Добавляем новый класс и запоминаем его
        container.classList.add(className);
        container._preloadingClass = className;

        // 6. Через 3 секунды удаляем этот класс
        container._timeoutId = setTimeout(function () {
          container.classList.remove(className);
          delete container._timeoutId;
          delete container._preloadingClass;
        }, 3000);
      });
    });
  }

  function OnLoad() {
    itemActionMenu();
    multilevelMenu();
    CopyToClipboard();
    init();
    FormsFree();
    AutoresizeTextarea();
    CustomFileUpload();
    initCopyDataAttrToClipboardBtns();
    PreloadAnimation();
  }
  function iconsInit() {
    searchIcon();
  }
  function tablesInit() {
    initTreeTable();
  }
  function CustomFileUploadInit() {
    CustomFileUpload();
  }
  function CollapseTableTdInit() {
    initCollapseTableTd({
      debug: true
    });
  }
  function ComponentsPage() {
    initCollapseTableTd({
      debug: true
    });
  }

  exports.CollapseTableTdInit = CollapseTableTdInit;
  exports.ComponentsPage = ComponentsPage;
  exports.CustomFileUploadInit = CustomFileUploadInit;
  exports.OnLoad = OnLoad;
  exports.iconsInit = iconsInit;
  exports.tablesInit = tablesInit;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;

})({});
