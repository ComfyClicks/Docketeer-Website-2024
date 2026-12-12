import containers from '../../assets/features/containers.svg';
import network from '../../assets/features/network.svg';
import images from '../../assets/features/images.svg';
import kubernetes from '../../assets/features/kubernetes.svg';
import logs from '../../assets/features/logs.svg';
import metrics from '../../assets/features/metrics.svg';
import prune from '../../assets/features/prune.svg';
import configurations from '../../assets/features/configurations.svg';
import snapshot from '../../assets/features/snapshot.svg';

export interface FeatureRecord { header: string; img: string; info: string; }
export const featureData: readonly FeatureRecord[] = [
    {
      header: 'Container Management',
      img: containers,
      info: 'Create, start, stop, and delete Docker containers in one place.',
    },
    {
      header: 'Network Management',
      img: network,
      info: 'See how containers connect across your Docker networks.',
    },
    {
      header: 'Image Management',
      img: images,
      info: 'View, run, and remove Docker images or check for vulnerabilities.',
    },
    {
      header: 'Container Metrics',
      img: metrics,
      info: 'Chart resource usage and save metrics for each container.',
    },
    {
      header: 'Snapshots',
      img: snapshot,
      info: 'Compare saved metrics to see how resource usage changes over time.',
    },
    {
      header: 'Cluster Metrics',
      img: kubernetes,
      info: 'Monitor Kubernetes nodes and kubelets from a single dashboard.',
    },
    {
      header: 'Detailed Process Logs',
      img: logs,
      info: 'Search container logs and download them for later review.',
    },
    {
      header: 'System Prune',
      img: prune,
      info: 'Free up space by removing unused Docker images and networks.',
    },
    {
      header: 'Prometheus Configurations',
      img: configurations,
      info: 'Choose which targets Prometheus scrapes for metrics.',
    },
  ];
