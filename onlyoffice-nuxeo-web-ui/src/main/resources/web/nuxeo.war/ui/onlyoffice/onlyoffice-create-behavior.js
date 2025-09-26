export const OnlyOfficeCreateMixin = (superclass) => class extends superclass {
  _defaultTitle(){ return 'New OnlyOffice Document'; }
  _isDocEditable(doc){ return doc && doc.type === 'File' && !!(doc.properties && doc.properties['file:content']); }
};
