import { Drawer } from '@base-ui/react/drawer';
import { useState } from 'react';
import { useAuth } from '../features/auth/useAuth';
import { useLanguage } from '../i18n/useLanguage';
import { LinkList } from './LinkList';
import styles from './MoreSheet.module.css';
import { pages } from './pages';

const collegeLinks = [
  pages.departments,
  pages.gallery,
  pages.achievements,
  pages.contact,
];

const familyLinks = [
  pages.timetable,
  pages.complaint,
  pages.profile,
  pages.events,
  pages.admissions,
];

/** The last menu item: the remaining pages, in a sheet that slides up. */
export function MoreSheet() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const parentLinks = user?.role === 'parent' ? [pages.meeting] : [];
  const links = user ? [...parentLinks, ...familyLinks, ...collegeLinks] : collegeLinks;
  const { icon: Icon, label } = pages.more;

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger className={styles.trigger}>
        <Icon aria-hidden="true" size={22} />
        {t(label)}
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} />
        <Drawer.Viewport className={styles.viewport}>
          <Drawer.Popup className={styles.sheet}>
            <div className={styles.handle} />
            <Drawer.Content>
              <Drawer.Title render={<h2 />}>{t(label)}</Drawer.Title>
              {/* Choosing a page closes the sheet. */}
              <div onClick={() => setOpen(false)}>
                <LinkList items={links} />
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
