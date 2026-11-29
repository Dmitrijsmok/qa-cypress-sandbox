#!/bin/bash
rm -rf results
npx cypress run --reporter junit --reporter-options "mochaFile=results/junit-[hash].xml"
if [ $? -eq 0 ]; then
  echo "PASS"
else
  echo "FAIL"
  exit 1
fi
