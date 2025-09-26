export function isEditable(doc){ return doc && doc.type === 'File' && doc.properties && doc.properties['file:content']; }
export function getOnlyOfficeUrl(doc){ return `/nuxeo/site/onlyoffice/edit/${doc.uid}`; }
