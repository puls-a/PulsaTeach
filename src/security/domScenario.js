// Self-contained so the same checks can run in an opaque preview iframe and
// in the offline curriculum audit. A fresh document is used for each scenario.
export function runDomScenario(doc, scenario) {
  const win = doc.defaultView;
  if (scenario === 'form-title') return doc.querySelector('#title')?.textContent === 'PulsaTeach JS';
  if (scenario === 'form-render-list') return [...doc.querySelectorAll('#list li')].map((item) => item.textContent).join(',') === 'HTML,CSS';
  if (scenario === 'form-prevent') {
    doc.querySelector('#form button')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true }));
    return doc.querySelector('[role="status"]')?.textContent === 'Submitted without reload';
  }
  if (scenario === 'form-input-value') return doc.querySelector('[role="status"]')?.textContent === 'draft';
  if (scenario === 'form-status-region') return doc.querySelector('[role="status"]')?.textContent === 'Task added';
  if (scenario === 'form-toggle-invalid') {
    const email = doc.querySelector('#email');
    if (!email?.classList.contains('is-invalid')) return false;
    email.value = 'learner@example.com';
    email.dispatchEvent(new win.Event('input', { bubbles: true }));
    return !email.classList.contains('is-invalid');
  }
  if (scenario === 'form-delegation') {
    doc.querySelector('#tasks button')?.click();
    return doc.querySelector('[role="status"]')?.textContent === 'Task selected';
  }
  const dialog = doc.querySelector('#modal');
  const trigger = doc.querySelector('#open');
  if (scenario === 'modal-open' || scenario === 'modal-escape' || scenario === 'modal-close' || scenario === 'modal-reopen' || scenario === 'modal-tab' || scenario === 'modal-close-status') {
    if (!dialog || !trigger || !dialog.hidden || trigger.getAttribute('aria-expanded') !== 'false') return false;
    trigger.click();
    const close = doc.querySelector('#close');
    const status = dialog.querySelector('[role="status"]');
    if (dialog.hidden || doc.activeElement !== close || trigger.getAttribute('aria-expanded') !== 'true' || !status?.textContent?.trim()) return false;
    if (scenario === 'modal-open') return true;
    const openedText = status.textContent;
    if (scenario === 'modal-tab') {
      const tab = new win.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      close.dispatchEvent(tab);
      return tab.defaultPrevented && doc.activeElement === close && !dialog.hidden;
    }
    if (scenario === 'modal-escape') close.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    else if (scenario === 'modal-reopen') {
      close.click();
      if (!dialog.hidden || doc.activeElement !== trigger) return false;
      trigger.click();
      return !dialog.hidden && doc.activeElement === close && trigger.getAttribute('aria-expanded') === 'true';
    } else close.click();
    if (scenario === 'modal-close-status') return dialog.hidden && status.textContent.trim() !== '' && status.textContent !== openedText;
    return dialog.hidden && doc.activeElement === trigger && trigger.getAttribute('aria-expanded') === 'false';
  }
  if (!['task-add', 'task-button-click', 'task-enter', 'task-toggle', 'task-toggle-back', 'task-remove', 'task-invalid', 'task-escape-html', 'task-unknown-action', 'task-multi-id', 'task-bogus-id'].includes(scenario)) return false;
  const form = doc.querySelector('#task-form');
  const input = doc.querySelector('#task-title');
  const button = doc.querySelector('#add-task');
  const list = doc.querySelector('#tasks');
  const status = doc.querySelector('[role="status"]');
  if (!form || !input || !button || !list || !status || list.children.length) return false;
  input.value = scenario === 'task-invalid' ? '   ' : scenario === 'task-escape-html' ? '<img src=x onerror=alert(1)>' : ' Review ';
  input.dispatchEvent(new win.Event('input', { bubbles: true }));
  if (scenario === 'task-invalid') {
    if (!button.disabled) return false;
    form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
    return list.children.length === 0 && Boolean(status.textContent.trim());
  }
  if (button.disabled) return false;
  if (scenario === 'task-button-click') button.click();
  else if (scenario === 'task-enter') input.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  else form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
  const item = list.querySelector('li[data-id]');
  if (scenario === 'task-escape-html') return item?.textContent.includes('<img src=x') && !item.querySelector('img');
  if (!item || item.textContent.indexOf('Review') < 0 || item.textContent.indexOf(' Review ') >= 0 || !button.disabled || input.value !== '' || !status.textContent.trim()) return false;
  if (['task-add', 'task-button-click', 'task-enter'].includes(scenario)) return true;
  if (scenario === 'task-bogus-id') {
    const other = doc.createElement('button');
    other.dataset.action = 'remove'; other.dataset.id = 'missing-task';
    item.appendChild(other); other.click();
    return list.querySelector('li[data-id]')?.dataset.id === item.dataset.id && list.children.length === 1;
  }
  if (scenario === 'task-multi-id') {
    input.value = ' Next ';
    input.dispatchEvent(new win.Event('input', { bubbles: true }));
    form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
    const second = list.querySelectorAll('li[data-id]');
    if (second.length !== 2 || second[0].dataset.id === second[1].dataset.id) return false;
    second[1].querySelector('button[data-action="remove"]')?.click();
    return list.children.length === 1 && list.firstElementChild?.dataset.id === item.dataset.id;
  }
  if (scenario === 'task-unknown-action') {
    const other = doc.createElement('button');
    other.dataset.action = 'archive'; other.dataset.id = item.dataset.id;
    item.appendChild(other); other.click();
    return list.querySelector('li[data-id]')?.dataset.id === item.dataset.id && list.children.length === 1;
  }
  if (scenario === 'task-toggle' || scenario === 'task-toggle-back') {
    const toggle = item.querySelector('button[data-action="toggle"]');
    if (!toggle) return false;
    toggle.click();
    if (!list.querySelector('li[data-id].is-done')) return false;
    if (scenario === 'task-toggle-back') {
      list.querySelector('button[data-action="toggle"]')?.click();
      return list.children.length === 1 && list.firstElementChild?.dataset.id === item.dataset.id && !list.firstElementChild.classList.contains('is-done');
    }
    return true;
  }
  const remove = item.querySelector('button[data-action="remove"]');
  if (!remove) return false;
  remove.click();
  return list.children.length === 0 && status.textContent.trim() !== '';
}

export function createDomScenarioBridge(parentOrigin = globalThis.window?.location?.origin) {
  const targetOrigin = JSON.stringify(parentOrigin || "*");
  return `<script>
    const runDomScenario = ${runDomScenario.toString()};
    const expectedOrigin = ${targetOrigin};
    window.addEventListener('message', function (event) {
      if (event.source !== parent || (expectedOrigin !== '*' && event.origin !== expectedOrigin)) return;
      if (event.data?.type !== 'pulsateach-dom-scenario-request') return;
      let pass = false;
      try { pass = runDomScenario(document, event.data.scenario) === true; } catch { /* A broken learner solution fails the scenario. */ }
      parent.postMessage({ type: 'pulsateach-dom-scenario-result', requestId: event.data.requestId, pass }, expectedOrigin);
    });
  </script>`;
}
