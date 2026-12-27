import { Download } from 'lucide-react'
import { assetGroups, type AssetGroup } from '../asset-list'
import { t } from '../strings'

const base = `${import.meta.env.BASE_URL}images/assets/`

export function AssetGallery({ group }: { group: AssetGroup }) {
  return (
    <ul className="assets">
      {assetGroups[group].map(({ name, label }) => (
        <li key={name} className="asset">
          <img src={`${base}thumbs/${name}.png`} alt={label} width="384" height="384" loading="lazy" />
          <span className="asset-label">{label}</span>
          <code className="asset-file">{name}.png</code>
          <a className="asset-download" href={`${base}${name}.png`} download={`${name}.png`} aria-label={t.asset.downloadFile(label)}>
            <Download size={14} aria-hidden />
            {t.asset.download}
          </a>
        </li>
      ))}
    </ul>
  )
}
