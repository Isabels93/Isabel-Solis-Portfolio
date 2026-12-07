import { Fragment } from 'react'
import { Link, usePath } from '../lib/router'
import { pageBreadcrumbs } from '../lib/routes'

export default function Breadcrumbs() {
  const crumbs = pageBreadcrumbs(usePath())
  return <nav aria-label="Breadcrumb" className="mb-2 text-[0.875rem] leading-relaxed">
    {crumbs.map((crumb, index) => <Fragment key={crumb.path}>
      {index > 0 && <span aria-hidden="true"> / </span>}
      {index === crumbs.length - 1 ? <span aria-current="page">{crumb.title}</span>
        : <Link to={crumb.path} className="underline-offset-4 hover:underline">{crumb.title}</Link>}
    </Fragment>)}
  </nav>
}
