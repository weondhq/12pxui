export type ComponentStatus = 'available' | 'planned';

export interface ComponentMeta {
  slug: string;
  name: string;
  description?: string;
  status: ComponentStatus;
  isNew?: boolean;
}

export const COMPONENTS: ComponentMeta[] = [
  { slug: 'accordion', name: 'Accordion', status: 'planned' },
  { slug: 'alert', name: 'Alert', status: 'planned' },
  { slug: 'avatar', name: 'Avatar', status: 'planned' },
  { slug: 'badge', name: 'Badge', status: 'planned' },
  { slug: 'breadcrumb', name: 'Breadcrumb', status: 'planned' },
  {
    slug: 'button',
    name: 'Button',
    description:
      'Kullanıcı aksiyonlarını tetiklemek için kullanılan buton bileşeni. Beş varyant, dört boyut ve üç yarıçap seçeneği sunar.',
    status: 'available',
  },
  { slug: 'card', name: 'Card', status: 'planned' },
  { slug: 'checkbox', name: 'Checkbox', status: 'planned' },
  { slug: 'command', name: 'Command', status: 'planned' },
  { slug: 'dialog', name: 'Dialog', status: 'planned' },
  { slug: 'dropdown-menu', name: 'Dropdown Menu', status: 'planned' },
  { slug: 'input', name: 'Input', status: 'planned' },
  { slug: 'kbd', name: 'Kbd', status: 'planned' },
  { slug: 'label', name: 'Label', status: 'planned' },
  { slug: 'popover', name: 'Popover', status: 'planned' },
  { slug: 'radio-group', name: 'Radio Group', status: 'planned' },
  { slug: 'select', name: 'Select', status: 'planned' },
  { slug: 'separator', name: 'Separator', status: 'planned' },
  { slug: 'skeleton', name: 'Skeleton', status: 'planned' },
  { slug: 'switch', name: 'Switch', status: 'planned' },
  {
    slug: 'table',
    name: 'Table',
    description:
      'Yapılandırılmış verileri satır ve sütunlarla görüntülemek için erişilebilir tablo bileşenleri. Başlık, gövde, alt bilgi ve açıklama destekler.',
    status: 'available',
    isNew: true,
  },
  { slug: 'tabs', name: 'Tabs', status: 'planned' },
  { slug: 'textarea', name: 'Textarea', status: 'planned' },
  { slug: 'tooltip', name: 'Tooltip', status: 'planned' },
];

export const AVAILABLE_COMPONENTS = COMPONENTS.filter(
  (component) => component.status === 'available'
);

export const NEW_COMPONENTS = [
  COMPONENTS.find((component) => component.slug === 'table')!,
  COMPONENTS.find((component) => component.slug === 'button')!,
];

export const PLANNED_COMPONENTS = COMPONENTS.filter(
  (component) => component.status === 'planned'
);

export function getComponent(slug: string): ComponentMeta | undefined {
  return COMPONENTS.find((component) => component.slug === slug);
}

export interface SectionMeta {
  id: string;
  label: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'components', label: 'Components' },
  { id: 'installation', label: 'Installation' },
  { id: 'theming', label: 'Theming' },
  { id: 'changelog', label: 'Changelog' },
];
