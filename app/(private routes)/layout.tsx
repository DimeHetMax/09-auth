import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  modal: ReactNode;
};

export default function PrivateLayout({ children, modal }: Props) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
