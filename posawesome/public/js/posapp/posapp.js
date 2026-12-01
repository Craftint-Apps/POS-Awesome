import { createApp } from 'vue';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import 'vuetify/styles';
import Home from './Home.vue';
import { evntBus } from './bus';

frappe.provide('frappe.PosApp');

frappe.PosApp.posapp = class {
  constructor({ parent }) {
    this.$parent = $(document);
    this.page = parent.page;
    this.make_body();
  }
  make_body() {
    this.$el = this.$parent.find('.main-section');
    const vuetify = createVuetify({
      components,
      directives,
      defaults: {
        VTextField: { variant: 'underlined' },
        VTextarea: { variant: 'underlined' },
        VSelect: { variant: 'underlined' },
        VAutocomplete: { variant: 'underlined' },
      },
      locale: { locale: 'en', rtl: { en: frappe.utils.is_rtl() } },
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            dark: false,
            colors: {
              background: '#FFFFFF',
              primary: '#0097A7',
              secondary: '#00BCD4',
              accent: '#9575CD',
              success: '#66BB6A',
              info: '#2196F3',
              warning: '#FF9800',
              error: '#E86674',
              orange: '#E65100',
              golden: '#A68C59',
              badge: '#F5528C',
              customPrimary: '#085294',
            },
          },
        },
      },
    });
    this.vue = createApp(Home);
    this.vue.config.globalProperties.__ = window.__;
    this.vue.config.globalProperties.frappe = window.frappe;
    this.vue.use(vuetify);
    this.vue.mount(this.$el[0]);
  }
  setup_header() {}
};

frappe.PosApp.evntBus = evntBus;
