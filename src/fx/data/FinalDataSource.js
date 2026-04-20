const ProjectBuildCost = {
  code: "ProjectBuildCost",
  title: "施工预算-成本科目"
}

export const FinalDataSources = [ProjectBuildCost]

export function isFinalDS(formCode) {
  return FinalDataSources.findIndex(ds => ds.code === formCode) !== -1
}

export function getDS(formCode) {
  return FinalDataSources.find(ds => ds.code === formCode)
}
