#!/usr/bin/env bash
# Read-only first-pass scan for checks 6, 8 and 9 of the 14-check AWS cost audit.
# Needs AWS CLI v2 and credentials with ec2:Describe* only. It changes nothing.
# Usage: ./find-idle-aws-resources.sh <region>   (optional: DAYS=90 to set snapshot age)
set -euo pipefail
REGION="${1:-${AWS_REGION:-${AWS_DEFAULT_REGION:-}}}"
[ -n "$REGION" ] || { echo "usage: $0 <region>" >&2; exit 1; }
DAYS="${DAYS:-90}"

echo "== Check 6: unattached EBS volumes (state 'available') in $REGION"
aws ec2 describe-volumes --region "$REGION" --filters Name=status,Values=available \
  --query 'Volumes[].{Id:VolumeId,GiB:Size,Type:VolumeType,Created:CreateTime}' --output table

echo "== Check 8: Elastic IPs not associated with anything in $REGION"
aws ec2 describe-addresses --region "$REGION" \
  --query 'Addresses[?AssociationId==`null`].{IP:PublicIp,AllocationId:AllocationId}' --output table

echo "== Check 9: snapshots owned by this account older than $DAYS days (compare with your backup policy before deleting)"
CUT=$(date -u -d "-$DAYS days" +%Y-%m-%dT%H:%M:%S 2>/dev/null || date -u -v-"$DAYS"d +%Y-%m-%dT%H:%M:%S)
aws ec2 describe-snapshots --region "$REGION" --owner-ids self \
  --query 'Snapshots[].[SnapshotId,VolumeSize,StartTime]' --output text | awk -v c="$CUT" '$3 < c {print}'
