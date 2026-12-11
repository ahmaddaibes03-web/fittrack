export const Alert = {
  alert(title, message = '', buttons) {
    const text = [title, message].filter(Boolean).join('\n');
    const action = buttons?.find(button => button.style === 'destructive') || buttons?.find(button => button.onPress && button.style !== 'cancel');
    if (action) {
      if (window.confirm(text)) action.onPress?.();
    } else {
      window.alert(text);
    }
  },
};
