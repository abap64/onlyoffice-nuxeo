import { LitElement, html, css } from 'lit';
//import '@polymer/paper-input/paper-input.js';
//import '@polymer/paper-button/paper-button.js';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-input.js';
import '@nuxeo/nuxeo-ui-elements/widgets/nuxeo-input.js';
//import '@nuxeo/nuxeo-ui-elements/nuxeo-button.js';
import '@nuxeo/nuxeo-ui-elements/nuxeo-button-styles.js';

export class OnlyOfficeSettings extends LitElement {
  static properties = { serverUrl: { type: String }, jwtSecret: { type: String } };
  static styles = css`:host{display:block;padding:1rem}.row{margin-bottom:.75rem}`;
  constructor(){ super(); this.serverUrl=''; this.jwtSecret=''; }
  _save(){
    this.dispatchEvent(new CustomEvent('onlyoffice-settings-save', { detail: { serverUrl: this.serverUrl, jwtSecret: this.jwtSecret }, bubbles: true, composed: true }));
  }
  render(){
    return html`<h3>OnlyOffice Settings</h3>
      <div class="row"><paper-input label="Server URL" .value=${this.serverUrl} @value-changed=${e=>this.serverUrl=e.detail.value}></paper-input></div>
      <div class="row"><paper-input label="JWT Secret" .value=${this.jwtSecret} @value-changed=${e=>this.jwtSecret=e.detail.value}></paper-input></div>
      <paper-button raised @click=${this._save}>Save</paper-button>`;
  }
}
customElements.define('onlyoffice-settings', OnlyOfficeSettings);
