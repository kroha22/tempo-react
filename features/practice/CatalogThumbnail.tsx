import {LearningCoverArt,learningCoverSource} from "./LearningCoverArt";
import styles from "./CatalogThumbnail.module.css";

/** Decorative only: catalog labels and navigation remain the accessible source of meaning. */
export function CatalogThumbnail({id}:{id:string}){
  if(!learningCoverSource(id))return null;
  return <span className={styles.art} aria-hidden="true"><LearningCoverArt id={id}/></span>;
}
