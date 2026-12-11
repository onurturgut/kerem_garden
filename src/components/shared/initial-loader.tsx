'use client';

import {useEffect, useState} from 'react';
import {LoadingVisual} from './loading-visual';

const LOADING_DURATION_MS = 5000;

export function InitialLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), LOADING_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return visible ? <LoadingVisual/> : null;
}
