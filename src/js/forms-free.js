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

let isListeningDocument = false;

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

export function FormsFree(context) {
  if (document.readyState !== "complete") {
    window.addEventListener("load", function () {
      FormsFree();
    });
  }

  if (!isListeningDocument) {
    isListeningDocument = true;

    $(document)
      .on("focus blur change", inputSelector, (e) => updateInputLabel(e.target))
      .on("blur change", inputSelector, (e) => validateInput(e.target))
      .on("reset", "form", (e) => {
        const $form = $(e.target),
          $formInputs = $form.find(inputSelector);

        $formInputs
          .removeClass("valid")
          .removeClass("invalid")
          .each((index, input) => updateInputLabel(input));

        $form.find("select.initialized").each((index, select) => {
          const $select = $(select),
            $visibleInput = $select.siblings("input.select-dropdown"),
            defaultValue = $select.children("[selected]").val();

          $select.val(defaultValue);
          $visibleInput.val(defaultValue);
        });
      })
      .on("focus", dateSelector, (e) => {
        e.target.type = "date";
      })
      .on("blur", dateSelector, (e) => {
        e.target.type = "text";
        $(`label[for="${e.target.id}"]`).removeClass("active");
      })
      .on("changed.bs.select", dropdownSelector, (e) => {
        updateDropdownLabel(e.target);
      });
  }

  $(inputSelector, context).each((index, input) => updateInputLabel(input));

  $(dateSelector, context).each((index, input) => (input.type = "text"));

  $(dropdownSelector, context).each((index, select) =>
    updateDropdownLabel(select),
  );
}

/**
 * Типы input, для которых обновляется active-состояние label.
 * @type {string[]}
 */

const inputTypes = [
    "text",
    "password",
    "email",
    "url",
    "tel",
    "number",
    "search",
    "search-md",
  ],
  inputSelector = inputTypes
    .map((selector) => `input[type=${selector}]`)
    .concat(["textarea:not(.js-summernote)"])
    .join(","),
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
  const maxLength = Number($input.attr("length")) || 0;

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
  const $this = $(input);

  let $labelAndIcon;
  if (!$this.hasClass("comboTreeInputBox")) {
    $labelAndIcon =
      $this.siblings(labelSelector).length > 0
        ? $this.siblings(labelSelector)
        : $this.parent(".js-formsFreeWrapper").siblings(labelSelector);
  } else {
    $labelAndIcon = $this.closest(".form-group").children(labelSelector);
  }

  const isActive =
      $this.val().length > 0 ||
      $this.is(":focus") ||
      $this.attr("placeholder") != null,
    $labelTwitterTypeahead = $this
      .parents(".twitter-typeahead")
      .siblings(labelSelector);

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
  const $this = $(input);

  if ($this.hasClass("validate")) {
    const hasValue = $this.val().length > 0,
      isValid = getIsValid($this);

    $this
      .toggleClass("valid", hasValue && isValid)
      .toggleClass("invalid", !isValid);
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
  const $select = $(select),
    isActive =
      select.value.length > 0 ||
      $select.find("option:selected:not(.bs-title-option)").length > 0 ||
      select.value !== "",
    $labelAndIcon =
      $select.closest("div").siblings(labelSelector).length > 0
        ? $select.closest("div").siblings(labelSelector)
        : $select
            .closest("div")
            .parent(".js-formsFreeWrapper")
            .siblings(labelSelector);
  $labelAndIcon.toggleClass("active", isActive);
  if ($labelAndIcon.hasClass("control-label__active")) {
    $labelAndIcon.addClass("active");
  }
}
