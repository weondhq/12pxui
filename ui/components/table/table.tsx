import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import './table.css';

const cx = (...classes: Array<string | undefined>) => classes.filter(Boolean).join(' ');

export interface TableProps extends ComponentPropsWithoutRef<'table'> {
  /** Tabloyu saran yatay kaydırma kapsayıcısına ek sınıf */
  containerClassName?: string;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ className, containerClassName, ...props }, ref) => (
    <div className={cx('ui-table-container', containerClassName)}>
      <table ref={ref} className={cx('ui-table', className)} {...props} />
    </div>
  )
);

export const TableHeader = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'thead'>>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={cx('ui-table-header', className)} {...props} />
  )
);

export const TableBody = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'tbody'>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cx('ui-table-body', className)} {...props} />
  )
);

export const TableFooter = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'tfoot'>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cx('ui-table-footer', className)} {...props} />
  )
);

export const TableRow = forwardRef<HTMLTableRowElement, ComponentPropsWithoutRef<'tr'>>(
  ({ className, ...props }, ref) => (
    <tr ref={ref} className={cx('ui-table-row', className)} {...props} />
  )
);

export const TableHead = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<'th'>>(
  ({ className, ...props }, ref) => (
    <th ref={ref} scope="col" className={cx('ui-table-head', className)} {...props} />
  )
);

export const TableCell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<'td'>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cx('ui-table-cell', className)} {...props} />
  )
);

export const TableCaption = forwardRef<HTMLTableCaptionElement, ComponentPropsWithoutRef<'caption'>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cx('ui-table-caption', className)} {...props} />
  )
);

Table.displayName = 'Table';
TableHeader.displayName = 'TableHeader';
TableBody.displayName = 'TableBody';
TableFooter.displayName = 'TableFooter';
TableRow.displayName = 'TableRow';
TableHead.displayName = 'TableHead';
TableCell.displayName = 'TableCell';
TableCaption.displayName = 'TableCaption';
