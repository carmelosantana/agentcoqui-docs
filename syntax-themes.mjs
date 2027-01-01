// Code colors made from the homepage's palette (app/globals.css).
const theme = (type, { text, accent, quiet, strong }) => ({
  name: `coqui-${type}`,
  type,
  colors: { 'editor.background': '#00000000', 'editor.foreground': text },
  settings: [
    { settings: { foreground: text } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: quiet } },
    {
      scope: [
        'string',
        'punctuation.definition.string',
        'constant.numeric',
        'constant.language',
        'markup.inline.raw',
      ],
      settings: { foreground: accent },
    },
    {
      scope: [
        'keyword',
        'storage',
        'keyword.operator.pipe',
        'entity.name.tag',
        'markup.heading',
      ],
      settings: { foreground: strong },
    },
    // A command and its plain words are ordinary text in the homepage's terminal.
    {
      scope: ['source.shell string.unquoted', 'source.shell constant.other.option', 'keyword.operator'],
      settings: { foreground: text },
    },
  ],
})

export const light = theme('light', { text: '#181b23', accent: '#253fce', quiet: '#5d606b', strong: '#6b2fb3' })
export const dark = theme('dark', { text: '#fafbff', accent: '#a9bbff', quiet: '#a0a6bd', strong: '#d3b8ff' })
