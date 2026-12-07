/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *	http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

export interface DirectiveDefinition {
    name: string;
    hasArgument: boolean;
    parameters: string[];
    template: string;
    description: string;
}

export const DIRECTIVES: readonly DirectiveDefinition[] = [
    {
        name: 'note',
        hasArgument: false,
        parameters: ['open', 'applies_to'],
        template: ':::{note}\nThis is a note.\n:::',
        description: 'A relevant piece of information with no serious repercussions if ignored.'
    },
    {
        name: 'warning',
        hasArgument: false,
        parameters: ['open', 'applies_to'],
        template: ':::{warning}\nThis is a warning.\n:::',
        description: 'You could permanently lose data or leak sensitive information.'
    },
    {
        name: 'tip',
        hasArgument: false,
        parameters: ['open', 'applies_to'],
        template: ':::{tip}\nThis is a tip.\n:::',
        description: 'Advice to help users make better choices when using a feature.'
    },
    {
        name: 'important',
        hasArgument: false,
        parameters: ['open', 'applies_to'],
        template: ':::{important}\nThis is an important notice.\n:::',
        description: 'Ignoring this information could impact performance or the stability of your system.'
    },
    {
        name: 'admonition',
        hasArgument: false,
        parameters: ['open', 'applies_to'],
        template: ':::{admonition} Custom Title\nContent here...\n:::',
        description: 'A plain admonition with custom title and no further styling.'
    },
    {
        name: 'dropdown',
        hasArgument: true,
        parameters: ['open', 'applies_to'],
        template: ':::{dropdown} Dropdown Title\nDropdown content\n:::',
        description: 'Dropdowns allow you to hide and reveal content on user interaction.'
    },
    {
        name: 'include',
        hasArgument: true,
        parameters: [],
        template: ':::{include} _snippets/reusable-snippet.md\n:::',
        description: 'Include content from another file into any given MD file.'
    },
    {
        name: 'image',
        hasArgument: true,
        parameters: ['alt', 'width', 'height', 'screenshot', 'title'],
        template: ':::{image} /path/to/image.png\n:alt: Image description\n:width: 250px\n:::',
        description: 'Include screenshots, inline images, icons, and more.'
    },
    {
        name: 'diagram',
        hasArgument: true,
        parameters: [],
        template: ':::{diagram} mermaid\nflowchart LR\n    A[Start] --> B{Decision}\n    B -->|Yes| C[Action 1]\n    B -->|No| D[Action 2]\n    C --> E[End]\n    D --> E\n:::',
        description: 'Render various types of diagrams using the Kroki service.'
    },
    {
        name: 'carousel',
        hasArgument: false,
        parameters: ['id', 'max-height'],
        template: '::::{carousel}\n:id: carousel-example\n:max-height: small\n\n:::{image} images/example1.png\n:alt: First image\n:title: First image title\n:::\n\n:::{image} images/example2.png\n:alt: Second image\n:title: Second image title\n:::\n\n::::',
        description: 'Create an image carousel with multiple images.'
    },
    {
        name: 'stepper',
        hasArgument: false,
        parameters: [],
        template: ':::::{stepper}\n\n::::{step} Install\nFirst install the dependencies.\n```shell\nnpm install\n```\n::::\n\n::::{step} Build\nThen build the project.\n```shell\nnpm run build\n```\n::::\n\n:::::',
        description: 'Provide a visual representation of sequential steps.'
    },
    {
        name: 'step',
        hasArgument: true,
        parameters: [],
        template: '::::{step} Step Title\nStep content goes here.\n::::',
        description: 'A single step within a stepper directive.'
    },
    {
        name: 'tab-set',
        hasArgument: false,
        parameters: ['group', 'sync'],
        template: '::::{tab-set}\n:group: example-group\n\n:::{tab-item} Tab #1 title\n:sync: tab1\nThis is where the content for tab #1 goes.\n:::\n\n:::{tab-item} Tab #2 title\n:sync: tab2\nThis is where the content for tab #2 goes.\n:::\n\n::::',
        description: 'Create tabbed content with multiple tab items.'
    },
    {
        name: 'tab-item',
        hasArgument: true,
        parameters: ['sync'],
        template: ':::{tab-item} Tab Title\n:sync: tab-id\nTab content goes here.\n:::',
        description: 'A single tab within a tab-set directive.'
    },
    {
        name: 'applies-switch',
        hasArgument: false,
        parameters: [],
        template: '::::{applies-switch}\n\n:::{applies-item} stack:\nContent for Stack\n:::\n\n:::{applies-item} serverless:\nContent for Serverless\n:::\n\n::::',
        description: 'Create tabbed content where each tab displays an applies_to badge instead of text titles.'
    },
    {
        name: 'applies-item',
        hasArgument: true,
        parameters: [],
        template: ':::{applies-item} stack:\nContent for this applicability\n:::',
        description: 'A single item within an applies-switch directive.'
    },
    {
        name: 'csv-include',
        hasArgument: true,
        parameters: ['caption', 'separator'],
        template: ':::{csv-include} _snippets/sample-data.csv\n:caption: Sample user data from the database\n:::',
        description: 'Include and render CSV files as formatted tables.'
    },
    {
        name: 'math',
        hasArgument: false,
        parameters: ['label'],
        template: ':::{math}\n:label: equation-label\nE = mc^2\n:::',
        description: 'Render mathematical expressions using LaTeX syntax. Mathematical expressions are rendered client-side using KaTeX for fast, accurate display.'
    },
    {
        name: 'button',
        hasArgument: false,
        parameters: ['type', 'align'],
        template: ':::{button}\n[Button Text](/link)\n:::',
        description: 'Styled link element for calls to action in documentation.'
    },
    {
        name: 'button-group',
        hasArgument: false,
        parameters: ['align'],
        template: '::::{button-group}\n:::{button}\n[Button Text](/link)\n:::\n::::',
        description: 'Group multiple buttons in a row.'
    },
    {
        name: 'agent-skill',
        hasArgument: false,
        parameters: ['url'],
        template: ':::{agent-skill}\n:url: https://github.com/elastic/agent-skills@elasticsearch-esql\nA skill is available to help AI agents with this topic.\n:::',
        description: 'Render a standardized callout that links to an Elastic AI agent skill.'
    },
    {
        name: 'changelog',
        hasArgument: false,
        parameters: ['type', 'subsections', 'link-visibility', 'description-visibility', 'dropdowns', 'highlights', 'release-dates', 'config', 'cdn', 'version', 'since_version'],
        template: ':::{changelog} elasticsearch\n:::',
        description: 'Render release notes from changelog bundles. The argument is an optional product name or bundle path.'
    },
    {
        name: 'table',
        hasArgument: false,
        parameters: ['widths', 'matrix', 'filterable'],
        template: ':::{table}\n:widths: auto\n\n| Column 1 | Column 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |\n:::',
        description: 'Wrap a pipe table to control column widths, highlight rows and columns, or add search and filters.'
    },
    {
        name: 'settings',
        hasArgument: true,
        parameters: ['deployment'],
        template: '::::{settings} /path/to/settings.yml\n::::',
        description: 'Render a settings reference from a YAML source file.'
    },
    {
        name: 'page-card',
        hasArgument: true,
        parameters: [],
        template: ':::{page-card} [Page title](page.md)\nOptional description.\n:::',
        description: 'Full-width clickable navigation row that links to another page.'
    },
    {
        name: 'card-group',
        hasArgument: false,
        parameters: ['title', 'intro', 'id', 'variant'],
        template: '::::{card-group}\n:title: Section title\n:id: section-id\n\n:::{link-card}\ntitle: Card title\nlink: /path/to/page.md\ndescription: Short description.\n:::\n::::',
        description: 'Section heading and card grid that wraps one or more link-card directives.'
    },
    {
        name: 'link-card',
        hasArgument: false,
        parameters: [],
        template: ':::{link-card}\ntitle: Card title\nlink: /path/to/page.md\ndescription: Short description.\nlinks:\n  - label: Link label\n    url: /path/to/page.md\n:::',
        description: 'Card with a title, a description, and a list of links. The body is YAML.'
    },
    {
        name: 'explore',
        hasArgument: false,
        parameters: ['title', 'intro', 'id', 'mode', 'level'],
        template: ':::::{explore}\n:id: explore\n:title: Explore the docs\n\n::::{card-group}\n:title: Group title\n:id: group-id\n\n:::{link-card}\ntitle: Card title\nlinks:\n  - label: Link label\n    url: /path/to/page.md\n:::\n::::\n:::::',
        description: 'Browse section of a hub page. Each nested card-group becomes a collapsible accordion.'
    },
    {
        name: 'hero',
        hasArgument: false,
        parameters: ['title', 'description', 'icon', 'primary-action', 'secondary-action', 'tertiary-action'],
        template: ':::{hero}\n:icon: elasticsearch\n:title: Product documentation hub\n:description: One-line summary of the product.\n:::',
        description: 'Full-bleed identity band with a product icon, title, description, and up to three actions.'
    },
    {
        name: 'get-started',
        hasArgument: false,
        parameters: [],
        template: ':::{get-started}\ntitle: Get started in 3 steps\nintro: One-line lead.\nsteps:\n  - title: First step\n    description: What to do.\n    link: /path/to/page.md\n    link-label: Start here\n:::',
        description: 'Numbered onboarding section for a hub page. The body is YAML.'
    },
    {
        name: 'whats-new',
        hasArgument: false,
        parameters: ['product'],
        template: ':::{whats-new}\n:product: product-key\n:::',
        description: 'Recency panel for a hub page. Content comes from hub-whats-new.yml or an inline YAML body.'
    },
    {
        name: 'on-this-page',
        hasArgument: false,
        parameters: [],
        template: ':::{on-this-page}\n:::',
        description: 'Row of links to the sections of a hub page. Place it under the hero.'
    },
    {
        name: 'related-learning',
        hasArgument: true,
        parameters: ['heading'],
        template: ':::{related-learning} catalog-id\n:::',
        description: 'Add a Related learning section that links to named destinations in the global catalog.'
    },
    {
        name: 'list-sub-pages',
        hasArgument: false,
        parameters: [],
        template: ':::{list-sub-pages}\n:::',
        description: 'List the child pages of the current section.'
    },
    {
        name: 'vector-sizing-calculator',
        hasArgument: false,
        parameters: [],
        template: ':::{vector-sizing-calculator}\n:::',
        description: 'Embed an interactive calculator that estimates disk and off-heap memory for dense_vector fields.'
    },
];

export const PARAMETER_VALUES: { [key: string]: string[] } = {
    'max-height': ['small', 'medium', 'none'],
    'group': ['languages', 'platforms', 'examples'],
    'sync': ['java', 'golang', 'python', 'javascript', 'curl'],
    'width': ['100px', '200px', '250px', '300px', '400px', '500px', '100%'],
    'height': ['100px', '200px', '300px', '400px', '500px'],
    'alt': ['Image description', 'Screenshot', 'Diagram', 'Icon'],
    'separator': [',', ';', '|', 'tab'],
    'caption': ['Table caption'],
    'type': ['primary', 'secondary'],
    'align': ['left', 'center', 'right'],
    'url': ['https://github.com/elastic/agent-skills@elasticsearch-esql'],
    'mode': ['collapsed', 'first', 'expanded'],
    'level': ['2', '3'],
    'variant': ['solutions'],
    'widths': ['auto', 'description', '4-8', '4-4-4', '3-3-3-3'],
    'link-visibility': ['auto', 'keep-links', 'hide-links'],
    'description-visibility': ['auto', 'keep-descriptions', 'keep-highlight-descriptions', 'hide-descriptions'],
    'deployment': ['ech', 'ece', 'eck', 'self'],
    'icon': ['elasticsearch', 'kibana', 'logstash', 'observability', 'security', 'beats', 'elastic-agent', 'elastic-stack', 'cloud-enterprise', 'ess', 'vectordb']
};

// Values for an option that differ by directive. Keys are '<directive>.<option>'.
// These take precedence over PARAMETER_VALUES, which is keyed by option name only.
export const DIRECTIVE_PARAMETER_VALUES: { [key: string]: string[] } = {
    'changelog.type': ['all', 'breaking-change', 'deprecation', 'known-issue']
};