import React from 'react';
import type { ComponentConfig, Field } from '@puckeditor/core';
import type { EditableTextSectionProps, SectionProps } from './types';

export const sectionFields: Record<keyof SectionProps, Field> = {
  label: { type: 'text', label: 'Editor label' },
  description: { type: 'textarea', label: 'Editor note' },
  visible: { type: 'checkbox', label: 'Visible', options: [{ label: 'Visible', value: true }] },
};

export const sectionDefaults = (label: string): SectionProps => ({ label, description: '', visible: true });

export const wrapSection = (props: SectionProps, children: React.ReactNode) => {
  if (!props.visible) return null;
  return (
    <section data-puck-label={props.label} className="relative">
      {props.description ? <p className="sr-only" aria-label={props.label}>{props.description}</p> : null}
      {children}
    </section>
  );
};

export function createSectionComponent<T extends SectionProps>(
  label: string,
  render: (props: T) => React.ReactNode,
  extraFields: Record<string, Field> = {},
  extraDefaults: Partial<T> = {},
): ComponentConfig<any> {
  return {
    fields: { ...sectionFields, ...extraFields },
    defaultProps: { ...sectionDefaults(label), ...extraDefaults } as T,
    render: (props) => wrapSection(props as unknown as SectionProps, render(props as unknown as T)),
  } as ComponentConfig<any>;
}

const editableTextFields = {
  eyebrow: { type: 'text', label: 'Eyebrow' },
  title: { type: 'text', label: 'Title' },
  body: { type: 'textarea', label: 'Body' },
  tone: {
    type: 'select', label: 'Tone', options: [
      { label: 'Neutral', value: 'neutral' }, { label: 'Indigo', value: 'indigo' },
      { label: 'Amber', value: 'amber' }, { label: 'Emerald', value: 'emerald' },
    ],
  },
  alignment: {
    type: 'radio', label: 'Alignment', options: [
      { label: 'Left', value: 'left' }, { label: 'Center', value: 'center' },
    ],
  },
} satisfies Record<string, Field>;

const toneClasses: Record<EditableTextSectionProps['tone'], string> = {
  neutral: 'bg-white border-slate-200',
  indigo: 'bg-indigo-50 border-indigo-200',
  amber: 'bg-amber-50 border-amber-200',
  emerald: 'bg-emerald-50 border-emerald-200',
};

export const EditableTextSection = createSectionComponent<EditableTextSectionProps>(
  'Editable text section',
  ({ eyebrow, title, body, tone, alignment }) => (
    <section className={`border-y px-4 py-12 sm:px-6 lg:px-8 ${toneClasses[tone]} ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      <div className="mx-auto max-w-4xl">
        {eyebrow ? <p className="text-xs font-black uppercase tracking-[0.16em] text-indigo-700">{eyebrow}</p> : null}
        <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
        <p className={`mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 ${alignment === 'center' ? 'mx-auto max-w-2xl' : 'max-w-3xl'}`}>{body}</p>
      </div>
    </section>
  ),
  editableTextFields,
  { eyebrow: 'New section', title: 'A new editable section', body: 'Add a clear, evidence-led message here.', tone: 'neutral', alignment: 'left' },
);
