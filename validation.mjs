export function validateInput(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('JSON object required');
  const {title, subtitle='', seconds=5} = value;
  if (typeof title !== 'string' || !title.trim() || title.length>80) throw new Error('Title: 1–80 characters required');
  if (typeof subtitle !== 'string' || subtitle.length>160) throw new Error('Subtitle: maximum 160 characters');
  if (typeof seconds !== 'number' || !Number.isInteger(seconds) || seconds<1 || seconds>30) throw new Error('Seconds: integer 1–30 required');
  return {title:title.trim(), subtitle:subtitle.trim(), seconds};
}
