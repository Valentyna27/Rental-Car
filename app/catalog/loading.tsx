'use client';
import { Bars } from 'react-loader-spinner';
import css from '@/app/catalog/loading.module.css';

const Loading = () => {
  return (
    <Bars
      height="120"
      width="120"
      color="#0b44cd"
      ariaLabel="bars-loading"
      wrapperStyle={{}}
      wrapperClass={css.bars}
      visible={true}
    />
  );
};

export default Loading;
