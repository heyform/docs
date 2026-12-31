export default defineAppConfig({
  shadcnDocs: {
    site: {
      name: 'HeyForm Help Center',
      description: 'Get the most out of HeyForm with our detailed help center guides and practices.',
    },
    theme: {
      customizable: false,
      color: 'blue',
      radius: 0.5,
    },
    header: {
      title: 'HeyForm Help Center',
      showTitle: true,
      darkModeToggle: false,
      logo: {
        light: '/logo.svg',
        dark: '/logo-dark.svg',
      },
      nav: [],
      links: [{
        title: 'GitHub',
        icon: 'lucide:github',
        to: 'https://github.com/heyform/heyform',
        target: '_blank',
      }],
    },
    aside: {
      useLevel: false,
      collapse: false,
    },
    main: {
      breadCrumb: true,
      showTitle: true,
    },
    footer: {
      credits: `Copyright HeyForm © ${new Date().getFullYear()}`,
      links: [],
    },
    toc: {
      enable: true,
      title: 'On this page',
      links: [{
        title: 'Star on GitHub',
        icon: 'lucide:star',
        to: 'https://go.heyform.net/github',
        target: '_blank',
      }, {
        title: 'Create Issues',
        icon: 'lucide:circle-dot',
        to: 'https://go.heyform.net/issue',
        target: '_blank',
      }, {
        title: 'Chat on Discord',
        icon: 'docs:discord',
        to: 'https://go.heyform.net/discord',
        target: '_blank',
      }, {
        title: 'Become a Sponsor',
        icon: 'lucide:hand-heart',
        to: 'https://go.heyform.net/sponsor',
        target: '_blank',
      }],
    },
    search: {
      enable: true,
      inAside: true,
    },
  },
});
