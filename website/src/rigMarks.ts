// Editorial display only. Limit this to the current Śākala excerpts.
// Each replacement preserves the UTF-16 offset used for highlighting.
// Never apply to Taittirīya, sūtra texts or stored witnesses.
const forms = ['नां॑','ना॑म्','मी॑','से॑','ने॑','नो॑','या॑','हे॑','गा॑','ता॑','ये॑','णा॑म्','ना॑']
export function rigMarks(text: string) {
  return forms.reduce((out, form) => out.replaceAll(form, form.replace('॑','᳚')),text)
}

// The nasal closes the isolated pada. Do not extend this to a joined म.
export function rigPadaMarks(text: string) {
  return rigMarks(text).replace(/(इन्द्र|म॒हान्त)॑म्(?=\s*।|$)/gu, '$1᳚म्')
}
